'use client';

import { useMemo, useRef, useState } from 'react';
import { downloadBlob } from '@/components/converters/BinaryConverterShell';
import { CONFIG_SAMPLES, convertConfig } from '@/lib/config-codecs';

const MODE_META = {
  'ini-to-yml': {
    badge: 'Developer Config Utility',
    title: 'INI to YML (YAML) Converter',
    description:
      'Convert legacy [section] INI configuration files into clean, structured YAML documents instantly in your browser.',
    inputLabel: 'Paste INI Config',
    outputLabel: 'Generated YAML Output',
    accept: '.ini,.cfg,.conf,.txt',
    downloadName: 'converted-config.yml',
    placeholder: '[server]\nhost=127.0.0.1\nport=8080',
  },
  'env-to-json': {
    badge: 'Next.js / Docker Utility',
    title: '.ENV to JSON Converter',
    description:
      'Transform .env environment variable files into structured JSON objects with optional number/boolean coercion.',
    inputLabel: 'Paste .ENV Content',
    outputLabel: 'Generated JSON Output',
    accept: '.env,.txt',
    downloadName: 'env-config.json',
    placeholder: 'NODE_ENV=production\nPORT=3000\nDEBUG=false',
  },
  'json-to-env': {
    badge: 'Next.js / Docker Utility',
    title: 'JSON to .ENV Converter',
    description:
      'Flatten nested JSON configs into uppercase KEY=VALUE .env files or shell export statements locally in your browser.',
    inputLabel: 'Paste JSON Config',
    outputLabel: 'Generated .ENV Output',
    accept: '.json,.txt',
    downloadName: 'converted.env',
    placeholder: '{\n  "port": 3000,\n  "database": { "host": "localhost" }\n}',
  },
  'toml-to-yaml': {
    badge: 'Rust / Python / Hugo',
    title: 'TOML to YAML Converter',
    description:
      'Convert Cargo.toml, pyproject.toml, and Hugo TOML configs into clean YAML syntax locally in your browser.',
    inputLabel: 'Paste TOML Config',
    outputLabel: 'Generated YAML Output',
    accept: '.toml,.txt',
    downloadName: 'converted-config.yml',
    placeholder: '[package]\nname = "my-app"\nversion = "1.0.0"',
  },
  'yaml-to-toml': {
    badge: 'Rust / Python / Hugo',
    title: 'YAML to TOML Converter',
    description:
      'Convert YAML configuration trees into standards-compliant TOML tables and key-value pairs in real time.',
    inputLabel: 'Paste YAML Config',
    outputLabel: 'Generated TOML Output',
    accept: '.yml,.yaml,.txt',
    downloadName: 'converted-config.toml',
    placeholder: 'package:\n  name: my-app\n  version: 1.0.0',
  },
  'properties-to-yaml': {
    badge: 'Spring Boot / Java',
    title: 'Properties to YAML Converter',
    description:
      'Convert Java and Spring Boot application.properties (including dot paths and indexed lists) into clean application.yml.',
    inputLabel: 'Paste .properties Content',
    outputLabel: 'Generated application.yml',
    accept: '.properties,.txt',
    downloadName: 'application.yml',
    placeholder: 'spring.application.name=my-service\nserver.port=8080',
  },
  'yaml-to-properties': {
    badge: 'Spring Boot / Java',
    title: 'YAML to Properties Converter',
    description:
      'Flatten nested Spring Boot application.yml configurations into dot-delimited .properties files locally.',
    inputLabel: 'Paste application.yml',
    outputLabel: 'Generated .properties Output',
    accept: '.yml,.yaml,.txt',
    downloadName: 'application.properties',
    placeholder: 'spring:\n  application:\n    name: my-service\nserver:\n  port: 8080',
  },
  'dotenv-to-yaml': {
    badge: 'Kubernetes & DevOps',
    title: '.ENV to YAML / Kubernetes Secret Converter',
    description:
      'Convert .env files into Plain YAML, Kubernetes ConfigMap manifests, or UTF-8 Base64-encoded Kubernetes Secret YAML.',
    inputLabel: 'Paste .ENV File',
    outputLabel: 'Generated YAML Manifest',
    accept: '.env,.txt',
    downloadName: 'config-manifest.yml',
    placeholder: 'APP_ENV=production\nDATABASE_URL=postgres://localhost/app',
  },
};

export default function ConfigConverterClient({ mode = 'ini-to-yml' }) {
  const cfg = MODE_META[mode] || MODE_META['ini-to-yml'];
  const fileInputRef = useRef(null);

  const [inputText, setInputText] = useState('');
  const [indent, setIndent] = useState(2);
  const [coerceTypes, setCoerceTypes] = useState(mode !== 'env-to-json');
  const [exportPrefix, setExportPrefix] = useState(false);
  const [uppercaseKeys, setUppercaseKeys] = useState(true);
  const [k8sKind, setK8sKind] = useState('ConfigMap');
  const [resourceName, setResourceName] = useState('app-config');
  const [namespace, setNamespace] = useState('default');
  const [copied, setCopied] = useState(false);

  const conversion = useMemo(() => {
    if (!inputText.trim()) {
      return { output: '', error: '', keyCount: 0 };
    }
    try {
      const res = convertConfig(inputText, mode, {
        indent,
        coerceTypes,
        exportPrefix,
        uppercaseKeys,
        k8sKind,
        resourceName,
        namespace,
      });
      return { output: res.output, error: '', keyCount: res.keyCount };
    } catch (err) {
      return {
        output: '',
        error: err?.message || 'Unable to parse input syntax.',
        keyCount: 0,
      };
    }
  }, [inputText, mode, indent, coerceTypes, exportPrefix, uppercaseKeys, k8sKind, resourceName, namespace]);

  async function handleFileSelect(e) {
    const file = e.target?.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      setInputText(text);
      setCopied(false);
    } catch {
      // Ignore read error
    }
    e.target.value = '';
  }

  function handleLoadSample() {
    setInputText(CONFIG_SAMPLES[mode] || '');
    setCopied(false);
  }

  function handleClear() {
    setInputText('');
    setCopied(false);
  }

  async function handleCopy() {
    if (!conversion.output) return;
    try {
      await navigator.clipboard.writeText(conversion.output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard failure
    }
  }

  function handleDownload() {
    if (!conversion.output) return;
    downloadBlob(conversion.output, cfg.downloadName, 'text/plain;charset=utf-8');
  }

  const showIndentOption = [
    'ini-to-yml',
    'env-to-json',
    'toml-to-yaml',
    'properties-to-yaml',
    'dotenv-to-yaml',
  ].includes(mode);

  const showCoerceOption = ['ini-to-yml', 'env-to-json', 'properties-to-yaml'].includes(mode);

  return (
    <section className="g-px pb-12 pt-2">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-6 shadow-[0_0_0_1px_rgba(34,211,238,0.15)] md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-200">
              {cfg.badge}
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              {cfg.title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
              {cfg.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              Load Sample
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-lg border border-zinc-700 bg-zinc-800/80 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-zinc-700"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Mode-specific options */}
        {(showIndentOption || showCoerceOption || mode === 'json-to-env' || mode === 'dotenv-to-yaml') && (
          <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-4 sm:grid-cols-2 lg:grid-cols-4">
            {showIndentOption && (
              <div>
                <label htmlFor="cfg-indent" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Indentation
                </label>
                <select
                  id="cfg-indent"
                  value={indent}
                  onChange={(e) => setIndent(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
                >
                  <option value={2}>2 Spaces</option>
                  <option value={4}>4 Spaces</option>
                  {mode === 'env-to-json' && <option value={0}>Minified JSON</option>}
                </select>
              </div>
            )}

            {showCoerceOption && (
              <div className="flex items-end">
                <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200">
                  <input
                    type="checkbox"
                    checked={coerceTypes}
                    onChange={(e) => setCoerceTypes(e.target.checked)}
                    className="h-4 w-4 accent-cyan-400"
                  />
                  <span>Auto-Type Numbers &amp; Booleans</span>
                </label>
              </div>
            )}

            {mode === 'json-to-env' && (
              <>
                <div className="flex items-end">
                  <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200">
                    <input
                      type="checkbox"
                      checked={uppercaseKeys}
                      onChange={(e) => setUppercaseKeys(e.target.checked)}
                      className="h-4 w-4 accent-cyan-400"
                    />
                    <span>UPPERCASE_KEYS</span>
                  </label>
                </div>
                <div className="flex items-end">
                  <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200">
                    <input
                      type="checkbox"
                      checked={exportPrefix}
                      onChange={(e) => setExportPrefix(e.target.checked)}
                      className="h-4 w-4 accent-cyan-400"
                    />
                    <span>Prefix with `export `</span>
                  </label>
                </div>
              </>
            )}

            {mode === 'dotenv-to-yaml' && (
              <>
                <div>
                  <label htmlFor="k8s-kind" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                    Target YAML Format
                  </label>
                  <select
                    id="k8s-kind"
                    value={k8sKind}
                    onChange={(e) => setK8sKind(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
                  >
                    <option value="ConfigMap">Kubernetes ConfigMap</option>
                    <option value="Secret">Kubernetes Secret (Base64)</option>
                    <option value="plain">Plain Key-Value YAML</option>
                  </select>
                </div>
                {k8sKind !== 'plain' && (
                  <>
                    <div>
                      <label htmlFor="k8s-name" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                        Resource Name
                      </label>
                      <input
                        id="k8s-name"
                        type="text"
                        value={resourceName}
                        onChange={(e) => setResourceName(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
                      />
                    </div>
                    <div>
                      <label htmlFor="k8s-ns" className="block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                        Namespace
                      </label>
                      <input
                        id="k8s-ns"
                        type="text"
                        value={namespace}
                        onChange={(e) => setNamespace(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 font-mono text-sm text-zinc-100"
                      />
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        )}

        {/* Dual Pane Editor */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-zinc-700 bg-zinc-900/80 p-4">
            <label htmlFor="cfg-input" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-300">
              {cfg.inputLabel}
            </label>
            <textarea
              id="cfg-input"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setCopied(false);
              }}
              placeholder={cfg.placeholder}
              spellCheck={false}
              className="h-80 w-full resize-y rounded-lg border border-zinc-700 bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept={cfg.accept}
                onChange={handleFileSelect}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg border border-zinc-600 bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:bg-zinc-700"
              >
                Upload Config File
              </button>
              {conversion.keyCount > 0 && (
                <span className="font-mono text-xs text-zinc-400">
                  {conversion.keyCount} top-level entries
                </span>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-700 bg-zinc-900/80 p-4">
            <label htmlFor="cfg-output" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-300">
              {cfg.outputLabel}
            </label>
            <textarea
              id="cfg-output"
              readOnly
              value={conversion.error ? `Error: ${conversion.error}` : conversion.output}
              placeholder="Converted output appears here instantly..."
              spellCheck={false}
              className={`h-80 w-full resize-y rounded-lg border p-3 font-mono text-xs leading-relaxed focus:outline-none ${
                conversion.error
                  ? 'border-red-500/60 bg-red-950/30 text-red-300'
                  : 'border-zinc-700 bg-zinc-950 text-zinc-100 placeholder:text-zinc-500'
              }`}
            />
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!conversion.output || Boolean(conversion.error)}
                className="rounded-lg bg-cyan-400 px-5 py-2 text-sm font-bold text-zinc-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied ? 'Copied!' : 'Copy Output'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                disabled={!conversion.output || Boolean(conversion.error)}
                className="rounded-lg border border-zinc-600 bg-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Download {cfg.downloadName.split('.').pop()?.toUpperCase()}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-200">
          100% Secure: API keys, database URLs, and server secrets never leave your browser.
        </div>
      </div>
    </section>
  );
}
