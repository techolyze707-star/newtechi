/**
 * Pure client-side Developer Config & Format Codecs.
 * Supports YAML, INI, .ENV, JSON, TOML, Java/Spring Boot .properties, and Kubernetes ConfigMap/Secret YAML.
 */

import { dump as dumpYaml, load as loadYaml } from 'js-yaml';
import { parse as parseToml, stringify as stringifyToml } from 'smol-toml';

function isPlainObject(value) {
  return Object.prototype.toString.call(value) === '[object Object]';
}

function unquote(val) {
  const s = String(val).trim();
  if (
    (s.startsWith('"') && s.endsWith('"') && s.length >= 2) ||
    (s.startsWith("'") && s.endsWith("'") && s.length >= 2)
  ) {
    return s.slice(1, -1);
  }
  return s;
}

function coercePrimitive(val) {
  const s = String(val).trim();
  if (s === '') return '';
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (s === 'null') return null;
  if (/^-?\d+(?:\.\d+)?$/.test(s)) {
    const n = Number(s);
    if (Number.isFinite(n)) return n;
  }
  return s;
}

function setNestedPath(root, pathParts, value) {
  let cursor = root;
  for (let i = 0; i < pathParts.length - 1; i += 1) {
    const seg = pathParts[i];
    const nextSeg = pathParts[i + 1];
    const nextIsIndex = /^\d+$/.test(nextSeg);

    if (Array.isArray(cursor)) {
      const idx = Number.parseInt(seg, 10);
      if (cursor[idx] === undefined || typeof cursor[idx] !== 'object' || cursor[idx] === null) {
        cursor[idx] = nextIsIndex ? [] : {};
      }
      cursor = cursor[idx];
    } else {
      if (
        cursor[seg] === undefined ||
        typeof cursor[seg] !== 'object' ||
        cursor[seg] === null
      ) {
        cursor[seg] = nextIsIndex ? [] : {};
      }
      cursor = cursor[seg];
    }
  }

  const last = pathParts[pathParts.length - 1];
  if (Array.isArray(cursor)) {
    cursor[Number.parseInt(last, 10)] = value;
  } else {
    cursor[last] = value;
  }
}

function splitDotBracketPath(keyStr) {
  // Turns `spring.datasource.url` or `servers[0].host` into ['spring', 'datasource', 'url'] / ['servers', '0', 'host']
  const parts = [];
  const regex = /([^.\[\]]+)|\[(\d+)\]/g;
  let m;
  while ((m = regex.exec(keyStr)) !== null) {
    parts.push(m[1] !== undefined ? m[1] : m[2]);
  }
  return parts.length ? parts : [keyStr];
}

function toUtf8Base64(str) {
  const bytes = new TextEncoder().encode(String(str));
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

// ---------------------------------------------------------------------------
// INI <-> Object
// ---------------------------------------------------------------------------

function formatIniValue(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : '';
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map((item) => formatIniValue(item)).join(',');
  return JSON.stringify(value);
}

function flattenForIni(objectValue, parentKey = '') {
  const entries = [];
  Object.entries(objectValue).forEach(([key, value]) => {
    const nextKey = parentKey ? `${parentKey}.${key}` : key;
    if (isPlainObject(value)) {
      entries.push(...flattenForIni(value, nextKey));
    } else if (Array.isArray(value)) {
      if (value.every((item) => !isPlainObject(item) && !Array.isArray(item))) {
        entries.push([nextKey, formatIniValue(value)]);
      } else {
        value.forEach((item, index) => {
          const arrayKey = `${nextKey}.${index}`;
          if (isPlainObject(item)) {
            entries.push(...flattenForIni(item, arrayKey));
          } else {
            entries.push([arrayKey, formatIniValue(item)]);
          }
        });
      }
    } else {
      entries.push([nextKey, formatIniValue(value)]);
    }
  });
  return entries;
}

export function objectToIni(obj) {
  if (!isPlainObject(obj)) {
    throw new Error('Top-level YAML must be an object with key/value pairs.');
  }
  const globalPairs = [];
  const sectionBlocks = [];

  Object.entries(obj).forEach(([topKey, topValue]) => {
    if (isPlainObject(topValue)) {
      const sectionPairs = flattenForIni(topValue);
      const sectionLines = sectionPairs.map(([k, v]) => `${k}=${v}`);
      sectionBlocks.push(`[${topKey}]\n${sectionLines.join('\n')}`);
      return;
    }
    if (Array.isArray(topValue)) {
      if (topValue.every((item) => !isPlainObject(item) && !Array.isArray(item))) {
        globalPairs.push([topKey, formatIniValue(topValue)]);
        return;
      }
      topValue.forEach((item, index) => {
        if (isPlainObject(item)) {
          const sectionPairs = flattenForIni(item);
          sectionBlocks.push(`[${topKey}.${index}]\n${sectionPairs.map(([k, v]) => `${k}=${v}`).join('\n')}`);
        } else {
          globalPairs.push([`${topKey}.${index}`, formatIniValue(item)]);
        }
      });
      return;
    }
    globalPairs.push([topKey, formatIniValue(topValue)]);
  });

  const parts = [];
  if (globalPairs.length) parts.push(globalPairs.map(([k, v]) => `${k}=${v}`).join('\n'));
  if (sectionBlocks.length) parts.push(sectionBlocks.join('\n\n'));
  return parts.join('\n\n').trim();
}

export function parseIni(text, { coerceTypes = true } = {}) {
  const lines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/);
  const root = {};
  let currentSection = '';

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith(';') || trimmed.startsWith('#')) continue;

    const secMatch = trimmed.match(/^\[([^\]]+)\]$/);
    if (secMatch) {
      currentSection = secMatch[1].trim();
      continue;
    }

    const eqIdx = trimmed.indexOf('=');
    const colonIdx = trimmed.indexOf(':');
    const sepIdx = eqIdx >= 0 ? eqIdx : colonIdx;
    if (sepIdx <= 0) continue;

    const rawKey = trimmed.slice(0, sepIdx).trim();
    let rawVal = trimmed.slice(sepIdx + 1).trim();

    // Strip inline comments when unquoted
    if (!rawVal.startsWith('"') && !rawVal.startsWith("'")) {
      rawVal = rawVal.replace(/\s+[;#].*$/, '').trim();
    }
    const cleanVal = unquote(rawVal);
    const finalVal = coerceTypes ? coercePrimitive(cleanVal) : cleanVal;

    const fullPath = currentSection
      ? [...splitDotBracketPath(currentSection), ...splitDotBracketPath(rawKey)]
      : splitDotBracketPath(rawKey);
    setNestedPath(root, fullPath, finalVal);
  }

  return root;
}

// ---------------------------------------------------------------------------
// .ENV <-> JSON / YAML
// ---------------------------------------------------------------------------

export function parseEnv(text, { coerceTypes = false } = {}) {
  const lines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/);
  const out = {};

  for (const rawLine of lines) {
    let line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    if (/^export\s+/i.test(line)) {
      line = line.replace(/^export\s+/i, '').trim();
    }

    const eqIdx = line.indexOf('=');
    if (eqIdx <= 0) continue;

    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();

    if (val.startsWith('"') && val.endsWith('"') && val.length >= 2) {
      val = val
        .slice(1, -1)
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\r')
        .replace(/\\"/g, '"');
    } else if (val.startsWith("'") && val.endsWith("'") && val.length >= 2) {
      val = val.slice(1, -1);
    } else {
      val = val.replace(/\s+#.*$/, '').trim();
    }

    out[key] = coerceTypes ? coercePrimitive(val) : val;
  }

  return out;
}

export function objectToEnv(
  obj,
  { exportPrefix = false, uppercaseKeys = true, separator = '_' } = {}
) {
  if (!isPlainObject(obj)) {
    throw new Error('Top-level JSON must be an object of key/value pairs.');
  }

  const pairs = [];
  const walk = (node, prefix = '') => {
    for (const [k, v] of Object.entries(node)) {
      const rawName = prefix ? `${prefix}${separator}${k}` : k;
      const finalKey = uppercaseKeys
        ? rawName.replace(/[^a-zA-Z0-9]+/g, separator).toUpperCase()
        : rawName;

      if (isPlainObject(v)) {
        walk(v, rawName);
      } else if (Array.isArray(v)) {
        const joined = v.every((x) => !isPlainObject(x))
          ? v.map((x) => String(x ?? '')).join(',')
          : JSON.stringify(v);
        pairs.push([finalKey, joined]);
      } else {
        pairs.push([finalKey, v === null || v === undefined ? '' : String(v)]);
      }
    }
  };
  walk(obj);

  return pairs
    .map(([key, val]) => {
      const needsQuotes = /[\s#"'\n]/.test(val) || val === '';
      const formattedVal = needsQuotes
        ? `"${val.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n')}"`
        : val;
      return `${exportPrefix ? 'export ' : ''}${key}=${formattedVal}`;
    })
    .join('\n');
}

// ---------------------------------------------------------------------------
// Java / Spring Boot .properties <-> Object
// ---------------------------------------------------------------------------

export function parseProperties(text, { coerceTypes = true } = {}) {
  const rawLines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/);
  const logicalLines = [];
  let buffer = '';

  for (const line of rawLines) {
    if (buffer) {
      buffer += line.replace(/^\s+/, '');
    } else {
      buffer = line;
    }
    if (buffer.endsWith('\\') && !buffer.endsWith('\\\\')) {
      buffer = buffer.slice(0, -1);
    } else {
      logicalLines.push(buffer);
      buffer = '';
    }
  }
  if (buffer) logicalLines.push(buffer);

  const root = {};
  for (const line of logicalLines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('!')) continue;

    // Split on first unescaped '=' or ':'
    let sepIdx = -1;
    for (let i = 0; i < trimmed.length; i += 1) {
      if (trimmed[i] === '\\') {
        i += 1;
        continue;
      }
      if (trimmed[i] === '=' || trimmed[i] === ':') {
        sepIdx = i;
        break;
      }
    }
    if (sepIdx <= 0) continue;

    const key = trimmed.slice(0, sepIdx).trim();
    const rawVal = trimmed.slice(sepIdx + 1).trim();
    const cleanVal = rawVal.replace(/\\n/g, '\n').replace(/\\:/g, ':').replace(/\\=/g, '=');
    const finalVal = coerceTypes ? coercePrimitive(cleanVal) : cleanVal;
    setNestedPath(root, splitDotBracketPath(key), finalVal);
  }

  return root;
}

export function objectToProperties(obj) {
  if (!isPlainObject(obj)) {
    throw new Error('Top-level YAML must be an object.');
  }
  const lines = [];
  const walk = (node, prefix = '') => {
    if (Array.isArray(node)) {
      if (node.every((x) => !isPlainObject(x) && !Array.isArray(x))) {
        lines.push(`${prefix}=${node.map((x) => String(x ?? '')).join(',')}`);
      } else {
        node.forEach((item, idx) => {
          walk(item, `${prefix}[${idx}]`);
        });
      }
      return;
    }
    if (isPlainObject(node)) {
      for (const [k, v] of Object.entries(node)) {
        const next = prefix ? `${prefix}.${k}` : k;
        walk(v, next);
      }
      return;
    }
    const str = node === null || node === undefined ? '' : String(node).replace(/\r?\n/g, '\\n');
    lines.push(`${prefix}=${str}`);
  };
  walk(obj);
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Unified Converter Dispatcher
// ---------------------------------------------------------------------------

export function convertConfig(inputText, mode, options = {}) {
  const trimmed = String(inputText || '').trim();
  if (!trimmed) return { output: '', keyCount: 0 };

  const indent = options.indent ?? 2;

  switch (mode) {
    case 'yml-to-ini': {
      const parsed = loadYaml(inputText);
      if (parsed === null || parsed === undefined) return { output: '', keyCount: 0 };
      const output = objectToIni(parsed);
      return { output, keyCount: output.split('\n').filter((l) => l.includes('=')).length };
    }

    case 'ini-to-yml': {
      const obj = parseIni(inputText, { coerceTypes: options.coerceTypes ?? true });
      const output = dumpYaml(obj, { indent, lineWidth: -1, noRefs: true });
      return { output: output.trimEnd(), keyCount: Object.keys(obj).length };
    }

    case 'env-to-json': {
      const obj = parseEnv(inputText, { coerceTypes: options.coerceTypes ?? false });
      const space = indent === 0 ? undefined : indent;
      const output = JSON.stringify(obj, null, space);
      return { output, keyCount: Object.keys(obj).length };
    }

    case 'json-to-env': {
      const obj = JSON.parse(inputText);
      const output = objectToEnv(obj, {
        exportPrefix: Boolean(options.exportPrefix),
        uppercaseKeys: options.uppercaseKeys ?? true,
      });
      return { output, keyCount: output ? output.split('\n').length : 0 };
    }

    case 'toml-to-yaml': {
      const obj = parseToml(inputText);
      const output = dumpYaml(obj, { indent, lineWidth: -1, noRefs: true });
      return { output: output.trimEnd(), keyCount: Object.keys(obj).length };
    }

    case 'yaml-to-toml': {
      const obj = loadYaml(inputText);
      if (!isPlainObject(obj)) {
        throw new Error('Top-level YAML must be a mapping/object to convert to TOML.');
      }
      const output = stringifyToml(obj);
      return { output: output.trimEnd(), keyCount: Object.keys(obj).length };
    }

    case 'properties-to-yaml': {
      const obj = parseProperties(inputText, { coerceTypes: options.coerceTypes ?? true });
      const output = dumpYaml(obj, { indent, lineWidth: -1, noRefs: true });
      return { output: output.trimEnd(), keyCount: Object.keys(obj).length };
    }

    case 'yaml-to-properties': {
      const obj = loadYaml(inputText);
      const output = objectToProperties(obj);
      return { output, keyCount: output ? output.split('\n').length : 0 };
    }

    case 'dotenv-to-yaml': {
      const envObj = parseEnv(inputText, { coerceTypes: false });
      const k8sKind = options.k8sKind || 'plain';
      const resourceName = (options.resourceName || 'app-config').trim() || 'app-config';
      const namespace = (options.namespace || 'default').trim() || 'default';

      let targetObj = envObj;
      if (k8sKind === 'ConfigMap') {
        targetObj = {
          apiVersion: 'v1',
          kind: 'ConfigMap',
          metadata: { name: resourceName, namespace },
          data: envObj,
        };
      } else if (k8sKind === 'Secret') {
        const encoded = {};
        for (const [k, v] of Object.entries(envObj)) {
          encoded[k] = toUtf8Base64(v);
        }
        targetObj = {
          apiVersion: 'v1',
          kind: 'Secret',
          metadata: { name: resourceName, namespace },
          type: 'Opaque',
          data: encoded,
        };
      }

      const output = dumpYaml(targetObj, { indent, lineWidth: -1, noRefs: true });
      return { output: output.trimEnd(), keyCount: Object.keys(envObj).length };
    }

    default:
      throw new Error(`Unsupported config conversion mode: ${mode}`);
  }
}

export const CONFIG_SAMPLES = {
  'yml-to-ini': `app:
  name: techolyze-api
  env: production
database:
  host: 127.0.0.1
  port: 5432
  ssl: true`,

  'ini-to-yml': `; Application Configuration
[app]
name=techolyze-api
env=production
debug=false

[database]
host=127.0.0.1
port=5432
pool.max=20`,

  'env-to-json': `# Next.js / Docker Environment
NODE_ENV=production
PORT=3000
NEXT_PUBLIC_SITE_URL="https://techolyze.com"
ENABLE_ANALYTICS=true
JWT_SECRET="replace-with-32-char-secret"`,

  'json-to-env': `{
  "nodeEnv": "production",
  "port": 3000,
  "database": {
    "host": "db.internal",
    "port": 5432
  },
  "allowedOrigins": ["https://techolyze.com", "https://app.techolyze.com"]
}`,

  'toml-to-yaml': `# Cargo / App Config
[package]
name = "fast-parser"
version = "1.4.0"
edition = "2021"

[dependencies]
serde = { version = "1.0", features = ["derive"] }
tokio = "1.38"`,

  'yaml-to-toml': `package:
  name: fast-parser
  version: 1.4.0
  edition: '2021'
server:
  host: 0.0.0.0
  port: 8080
  workers: 4`,

  'properties-to-yaml': `# Spring Boot application.properties
spring.application.name=orders-service
server.port=8080
spring.datasource.url=jdbc:postgresql://localhost:5432/orders
spring.datasource.hikari.maximum-pool-size=15
servers[0].host=api-east.internal
servers[1].host=api-west.internal`,

  'yaml-to-properties': `spring:
  application:
    name: orders-service
  datasource:
    url: jdbc:postgresql://localhost:5432/orders
    hikari:
      maximum-pool-size: 15
server:
  port: 8080`,

  'dotenv-to-yaml': `# Microservice Secrets
APP_ENV=production
LOG_LEVEL=info
DATABASE_URL=postgres://user:pass@pg-primary:5432/app
REDIS_HOST=redis-cache.internal`,
};
