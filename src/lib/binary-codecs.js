/**
 * Pure client-side Binary, Intel HEX, Motorola S-Record (SREC), XML, XCAL & TunerPro XDF Codecs.
 * Zero external dependencies — runs identically in browser and Node.js.
 */

const MAX_BINARY_SPAN_BYTES = 64 * 1024 * 1024; // 64 MB safety guard for sparse maps

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

/**
 * Compute standard IEEE 802.3 CRC-32 as an 8-character uppercase hex string.
 * @param {Uint8Array} bytes
 * @returns {string}
 */
export function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return ((crc ^ 0xffffffff) >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

export function formatHexAddress(address, minDigits = 4) {
  const unsigned = Number(address) >>> 0;
  const hex = unsigned.toString(16).toUpperCase();
  return `0x${hex.padStart(minDigits, '0')}`;
}

export function parseHexAddressInput(value, fallback = 0) {
  if (value === undefined || value === null || String(value).trim() === '') {
    return fallback >>> 0;
  }
  const cleaned = String(value).trim().replace(/^0x/i, '');
  if (!/^[0-9a-fA-F]+$/.test(cleaned)) {
    throw new Error(`Invalid hexadecimal address: "${value}". Use format like 0x0000 or 0x10000.`);
  }
  const parsed = Number.parseInt(cleaned, 16);
  if (!Number.isFinite(parsed) || parsed < 0) {
    throw new Error(`Invalid hexadecimal address: "${value}".`);
  }
  return parsed >>> 0;
}

/**
 * Format a 16-byte-per-row hex + ASCII dump preview for binary inspection.
 * @param {Uint8Array} bytes
 * @param {number} maxBytes
 * @param {number} baseAddress
 * @returns {string}
 */
export function formatHexPreview(bytes, maxBytes = 512, baseAddress = 0) {
  if (!bytes || bytes.length === 0) return '';
  const limit = Math.min(bytes.length, maxBytes);
  const lines = [];
  const base = baseAddress >>> 0;

  for (let offset = 0; offset < limit; offset += 16) {
    const addrHex = ((base + offset) >>> 0).toString(16).toUpperCase().padStart(8, '0');
    const hexCols = [];
    let ascii = '';

    for (let i = 0; i < 16; i += 1) {
      if (offset + i < limit) {
        const b = bytes[offset + i];
        hexCols.push(b.toString(16).toUpperCase().padStart(2, '0'));
        ascii += b >= 0x20 && b <= 0x7e ? String.fromCharCode(b) : '.';
      } else {
        hexCols.push('  ');
      }
    }

    const left = hexCols.slice(0, 8).join(' ');
    const right = hexCols.slice(8, 16).join(' ');
    lines.push(`${addrHex}  ${left}  ${right}  |${ascii}|`);
  }

  if (bytes.length > limit) {
    lines.push(`... (${(bytes.length - limit).toLocaleString()} more bytes omitted from preview; full binary included in download)`);
  }
  return lines.join('\n');
}

/**
 * Parse comma-separated hex address ranges (e.g. "0x1000-0x10FF, 0x2000-0x20AF").
 * @param {string} inputText
 * @returns {Array<{start: number, end: number}>}
 */
export function parseKnownRanges(inputText) {
  if (!inputText || !inputText.trim()) {
    return [];
  }

  return inputText
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const segments = part.split('-').map((v) => v.trim());
      if (segments.length !== 2 || !segments[0] || !segments[1]) {
        throw new Error('Invalid known range format. Use comma-separated ranges like 0x1000-0x10FF.');
      }
      const start = parseHexAddressInput(segments[0]);
      const end = parseHexAddressInput(segments[1]);
      return {
        start: Math.min(start, end),
        end: Math.max(start, end),
      };
    });
}

/**
 * Scan binary buffer for contiguous non-silent runs (skipping >= silenceThreshold consecutive 0x00/0xFF bytes),
 * while preserving any bytes inside knownRanges.
 * @param {Uint8Array} binaryData
 * @param {number} silenceThreshold
 * @param {Array<{start: number, end: number}>} knownRanges
 * @returns {Array<{start: number, end: number}>}
 */
export function findDefinedRuns(binaryData, silenceThreshold = 16, knownRanges = []) {
  const runs = [];
  let runStart = -1;
  let silentCount = 0;

  const isInKnownRange = (address) => {
    for (let i = 0; i < knownRanges.length; i += 1) {
      const r = knownRanges[i];
      if (address >= r.start && address <= r.end) {
        return true;
      }
    }
    return false;
  };

  for (let i = 0; i < binaryData.length; i += 1) {
    const byte = binaryData[i];
    const silent = !isInKnownRange(i) && (byte === 0x00 || byte === 0xff);

    if (!silent) {
      if (runStart === -1) {
        runStart = i;
      }
      silentCount = 0;
      continue;
    }

    if (runStart !== -1) {
      silentCount += 1;
      if (silentCount >= silenceThreshold) {
        const runEnd = i - silenceThreshold;
        if (runEnd >= runStart) {
          runs.push({ start: runStart, end: runEnd });
        }
        runStart = -1;
        silentCount = 0;
      }
    }
  }

  if (runStart !== -1) {
    runs.push({ start: runStart, end: binaryData.length - 1 });
  }

  return runs;
}

function toHex2(n) {
  return (n & 0xff).toString(16).toUpperCase().padStart(2, '0');
}

function toHex4(n) {
  return (n & 0xffff).toString(16).toUpperCase().padStart(4, '0');
}

function parseHexStrict(str, label) {
  if (!/^[0-9a-fA-F]+$/.test(str)) {
    throw new Error(`Invalid hexadecimal ${label}: "${str}".`);
  }
  return Number.parseInt(str, 16);
}

/**
 * Convert binary bytes to Intel HEX (.hex) text.
 */
export function binToIntelHex(binaryData, options = {}) {
  if (!binaryData || binaryData.length === 0) {
    throw new Error('Binary input is empty.');
  }

  const baseAddress = (options.baseAddress ?? 0) >>> 0;
  const bytesPerLine = Math.min(64, Math.max(8, Number(options.bytesPerLine) || 16));
  const sparse = Boolean(options.sparse);
  const silenceThreshold = Math.max(1, Number(options.silenceThreshold) || 16);
  const knownRanges = Array.isArray(options.knownRanges) ? options.knownRanges : [];

  const runs = sparse
    ? findDefinedRuns(binaryData, silenceThreshold, knownRanges)
    : [{ start: 0, end: binaryData.length - 1 }];

  if (runs.length === 0) {
    throw new Error('No non-silent calibration bytes found above the selected silence threshold.');
  }

  const lines = [];
  let lastUpperAddress = -1;
  let emittedBytes = 0;
  let minAddr = Infinity;
  let maxAddr = -1;

  for (const run of runs) {
    let offset = run.start;
    while (offset <= run.end) {
      const absAddress = (baseAddress + offset) >>> 0;
      const upperAddress = (absAddress >>> 16) & 0xffff;

      // Cross 64KB boundary safely without splitting inside a single record
      const bytesUntil64kBoundary = 0x10000 - (absAddress & 0xffff);
      const chunkLen = Math.min(bytesPerLine, run.end - offset + 1, bytesUntil64kBoundary);

      if (upperAddress !== lastUpperAddress) {
        const hi = (upperAddress >>> 8) & 0xff;
        const lo = upperAddress & 0xff;
        const sumEla = (0x02 + 0x00 + 0x00 + 0x04 + hi + lo) & 0xff;
        const csumEla = (0x100 - sumEla) & 0xff;
        lines.push(`:02000004${toHex4(upperAddress)}${toHex2(csumEla)}`);
        lastUpperAddress = upperAddress;
      }

      const lowAddr = absAddress & 0xffff;
      let sum = chunkLen + ((lowAddr >>> 8) & 0xff) + (lowAddr & 0xff) + 0x00;
      let dataHex = '';

      for (let i = 0; i < chunkLen; i += 1) {
        const b = binaryData[offset + i];
        sum += b;
        dataHex += toHex2(b);
      }

      const csum = (0x100 - (sum & 0xff)) & 0xff;
      lines.push(`:${toHex2(chunkLen)}${toHex4(lowAddr)}00${dataHex}${toHex2(csum)}`);

      if (absAddress < minAddr) minAddr = absAddress;
      if (absAddress + chunkLen - 1 > maxAddr) maxAddr = absAddress + chunkLen - 1;
      emittedBytes += chunkLen;
      offset += chunkLen;
    }
  }

  lines.push(':00000001FF');

  return {
    text: lines.join('\n'),
    recordCount: lines.length,
    byteCount: emittedBytes,
    startAddress: Number.isFinite(minAddr) ? minAddr >>> 0 : baseAddress,
    endAddress: maxAddr >= 0 ? maxAddr >>> 0 : baseAddress,
    segments: runs.length,
    crc32: crc32(binaryData),
  };
}

/**
 * Parse Intel HEX (.hex / .ihex / HEX .xcal) text into a Uint8Array.
 */
export function intelHexToBin(hexText, options = {}) {
  if (!hexText || !hexText.trim()) {
    throw new Error('Intel HEX input is empty.');
  }

  const padByte = (options.padByte ?? 0xff) & 0xff;
  const trimLeading = Boolean(options.trimLeading);

  const lines = hexText.split(/\r?\n/);
  const chunks = [];
  const checksumWarnings = [];

  let upperLinearBase = 0; // from type 04 (32-bit upper 16 bits)
  let segmentBase = 0; // from type 02 (20-bit segment * 16)
  let minAddress = Infinity;
  let maxAddress = -1;
  let dataRecordCount = 0;
  let dataByteCount = 0;
  let startAddress = null;

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx += 1) {
    const line = lines[lineIdx].trim();
    if (!line || !line.startsWith(':')) {
      continue;
    }

    if (line.length < 11) {
      throw new Error(`Line ${lineIdx + 1}: Intel HEX record is too short.`);
    }

    const byteCount = parseHexStrict(line.slice(1, 3), 'byte count');
    const addr16 = parseHexStrict(line.slice(3, 7), 'address');
    const recordType = parseHexStrict(line.slice(7, 9), 'record type');
    const expectedLen = 9 + byteCount * 2 + 2;

    if (line.length < expectedLen) {
      throw new Error(`Line ${lineIdx + 1}: Intel HEX line is shorter than declared byte count (${byteCount}).`);
    }

    // Checksum verification over all byte pairs from byteCount through checksum
    let checksumSum = 0;
    for (let pos = 1; pos < expectedLen; pos += 2) {
      checksumSum += parseHexStrict(line.slice(pos, pos + 2), 'hex byte');
    }
    if ((checksumSum & 0xff) !== 0) {
      checksumWarnings.push(`Line ${lineIdx + 1}: checksum mismatch (got 0x${line.slice(expectedLen - 2, expectedLen).toUpperCase()}).`);
    }

    const dataHex = line.slice(9, 9 + byteCount * 2);

    if (recordType === 0x00) {
      const payload = new Uint8Array(byteCount);
      for (let i = 0; i < byteCount; i += 1) {
        payload[i] = parseHexStrict(dataHex.slice(i * 2, i * 2 + 2), 'data byte');
      }
      const absBase = (upperLinearBase + segmentBase + addr16) >>> 0;
      chunks.push({ address: absBase, data: payload });

      if (byteCount > 0) {
        if (absBase < minAddress) minAddress = absBase;
        const end = (absBase + byteCount - 1) >>> 0;
        if (end > maxAddress) maxAddress = end;
      }
      dataRecordCount += 1;
      dataByteCount += byteCount;
    } else if (recordType === 0x01) {
      break;
    } else if (recordType === 0x02) {
      if (byteCount !== 2) {
        throw new Error(`Line ${lineIdx + 1}: Invalid Extended Segment Address (02) byte count.`);
      }
      segmentBase = (parseHexStrict(dataHex, 'extended segment') << 4) >>> 0;
      upperLinearBase = 0;
    } else if (recordType === 0x04) {
      if (byteCount !== 2) {
        throw new Error(`Line ${lineIdx + 1}: Invalid Extended Linear Address (04) byte count.`);
      }
      upperLinearBase = (parseHexStrict(dataHex, 'extended linear address') << 16) >>> 0;
      segmentBase = 0;
    } else if (recordType === 0x03 || recordType === 0x05) {
      if (byteCount === 4) {
        startAddress = parseHexStrict(dataHex, 'start address') >>> 0;
      }
    }
  }

  if (dataRecordCount === 0 || maxAddress < 0 || !Number.isFinite(minAddress)) {
    throw new Error('No Intel HEX data records (type 00) were found.');
  }

  const origin = trimLeading ? minAddress : 0;
  const outputSize = maxAddress - origin + 1;

  if (outputSize <= 0 || outputSize > MAX_BINARY_SPAN_BYTES) {
    throw new Error(
      `Decoded address span (${outputSize.toLocaleString()} bytes) exceeds the 64 MB browser limit. Try enabling "Trim Leading Empty Space" if your HEX starts at a high flash offset like 0x08000000.`
    );
  }

  const bytes = new Uint8Array(outputSize);
  if (padByte !== 0) {
    bytes.fill(padByte);
  }

  for (const chunk of chunks) {
    const writeOffset = chunk.address - origin;
    bytes.set(chunk.data, writeOffset);
  }

  return {
    bytes,
    byteLength: bytes.byteLength,
    dataByteCount,
    recordCount: dataRecordCount,
    minAddress: minAddress >>> 0,
    maxAddress: maxAddress >>> 0,
    startAddress,
    checksumWarnings,
    crc32: crc32(bytes),
  };
}

/**
 * Convert binary bytes to Motorola S-Record (.srec / .s19 / .s28 / .s37) text.
 */
export function binToSrec(binaryData, options = {}) {
  if (!binaryData || binaryData.length === 0) {
    throw new Error('Binary input is empty.');
  }

  const baseAddress = (options.baseAddress ?? 0) >>> 0;
  const bytesPerLine = Math.min(32, Math.max(8, Number(options.bytesPerLine) || 16));
  const recordFormat = options.recordFormat || 'auto';
  const headerText = String(options.headerText ?? 'techolyze.com').slice(0, 32);

  const endAddress = (baseAddress + binaryData.length - 1) >>> 0;

  let addrWidth = 2; // S1 (16-bit)
  if (recordFormat === 's1') addrWidth = 2;
  else if (recordFormat === 's2') addrWidth = 3;
  else if (recordFormat === 's3') addrWidth = 4;
  else {
    if (endAddress > 0xffffff) addrWidth = 4;
    else if (endAddress > 0xffff) addrWidth = 3;
    else addrWidth = 2;
  }

  if (recordFormat === 's1' && endAddress > 0xffff) {
    throw new Error('S1 (16-bit) format supports addresses up to 0xFFFF. Choose Auto, S2, or S3.');
  }
  if (recordFormat === 's2' && endAddress > 0xffffff) {
    throw new Error('S2 (24-bit) format supports addresses up to 0xFFFFFF. Choose Auto or S3.');
  }

  const dataType = addrWidth === 2 ? 'S1' : addrWidth === 3 ? 'S2' : 'S3';
  const termType = addrWidth === 2 ? 'S9' : addrWidth === 3 ? 'S8' : 'S7';

  const lines = [];

  // S0 Header Record
  const headerBytes = [];
  for (let i = 0; i < headerText.length; i += 1) {
    headerBytes.push(headerText.charCodeAt(i) & 0xff);
  }
  const s0Count = 2 + headerBytes.length + 1; // 2 addr bytes + data + 1 checksum
  const s0Sum = s0Count + headerBytes.reduce((a, b) => a + b, 0);
  const s0Csum = (~s0Sum) & 0xff;
  const s0DataHex = headerBytes.map(toHex2).join('');
  lines.push(`S0${toHex2(s0Count)}0000${s0DataHex}${toHex2(s0Csum)}`);

  // Data Records (S1/S2/S3)
  for (let offset = 0; offset < binaryData.length; offset += bytesPerLine) {
    const chunkLen = Math.min(bytesPerLine, binaryData.length - offset);
    const absAddr = (baseAddress + offset) >>> 0;

    const addrBytes = [];
    for (let shift = (addrWidth - 1) * 8; shift >= 0; shift -= 8) {
      addrBytes.push((absAddr >>> shift) & 0xff);
    }

    const recCount = addrWidth + chunkLen + 1;
    let sum = recCount;
    let addrHex = '';
    for (const ab of addrBytes) {
      sum += ab;
      addrHex += toHex2(ab);
    }

    let dataHex = '';
    for (let i = 0; i < chunkLen; i += 1) {
      const b = binaryData[offset + i];
      sum += b;
      dataHex += toHex2(b);
    }

    const csum = (~sum) & 0xff;
    lines.push(`${dataType}${toHex2(recCount)}${addrHex}${dataHex}${toHex2(csum)}`);
  }

  // Termination Record (S9/S8/S7)
  const termAddrBytes = [];
  for (let shift = (addrWidth - 1) * 8; shift >= 0; shift -= 8) {
    termAddrBytes.push((baseAddress >>> shift) & 0xff);
  }
  const termCount = addrWidth + 1;
  const termSum = termCount + termAddrBytes.reduce((a, b) => a + b, 0);
  const termCsum = (~termSum) & 0xff;
  const termAddrHex = termAddrBytes.map(toHex2).join('');
  lines.push(`${termType}${toHex2(termCount)}${termAddrHex}${toHex2(termCsum)}`);

  return {
    text: lines.join('\n'),
    recordCount: lines.length,
    byteCount: binaryData.length,
    addressType: dataType,
    startAddress: baseAddress,
    endAddress,
    crc32: crc32(binaryData),
  };
}

/**
 * Parse Motorola S-Record (.srec / .s19 / .s28 / .s37 / .mot) text into a Uint8Array.
 */
export function srecToBin(srecText, options = {}) {
  if (!srecText || !srecText.trim()) {
    throw new Error('Motorola S-Record input is empty.');
  }

  const padByte = (options.padByte ?? 0xff) & 0xff;
  const trimLeading = Boolean(options.trimLeading);

  const lines = srecText.split(/\r?\n/);
  const chunks = [];
  const checksumWarnings = [];
  let headerText = '';
  let minAddress = Infinity;
  let maxAddress = -1;
  let dataRecordCount = 0;
  let dataByteCount = 0;

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx += 1) {
    const line = lines[lineIdx].trim();
    if (!line || !/^S[0-9]/i.test(line)) {
      continue;
    }

    if (line.length < 10) {
      throw new Error(`Line ${lineIdx + 1}: S-Record line is too short.`);
    }

    const recType = line.slice(0, 2).toUpperCase();
    const byteCount = parseHexStrict(line.slice(2, 4), 'byte count');
    const expectedLen = 4 + byteCount * 2;

    if (line.length < expectedLen) {
      throw new Error(`Line ${lineIdx + 1}: S-Record line is shorter than declared byte count.`);
    }

    let checksumSum = byteCount;
    for (let pos = 4; pos < expectedLen; pos += 2) {
      checksumSum += parseHexStrict(line.slice(pos, pos + 2), 'hex byte');
    }
    if ((checksumSum & 0xff) !== 0xff) {
      checksumWarnings.push(`Line ${lineIdx + 1}: S-Record checksum mismatch.`);
    }

    if (recType === 'S0') {
      const dataHex = line.slice(8, expectedLen - 2);
      let decoded = '';
      for (let i = 0; i < dataHex.length; i += 2) {
        const b = parseHexStrict(dataHex.slice(i, i + 2), 'header byte');
        if (b >= 0x20 && b <= 0x7e) decoded += String.fromCharCode(b);
      }
      if (decoded) headerText = decoded;
      continue;
    }

    if (recType === 'S1' || recType === 'S2' || recType === 'S3') {
      const addrBytesLen = recType === 'S1' ? 2 : recType === 'S2' ? 3 : 4;
      const addrHexLen = addrBytesLen * 2;
      if (byteCount < addrBytesLen + 1) {
        throw new Error(`Line ${lineIdx + 1}: Invalid ${recType} byte count.`);
      }

      const address = parseHexStrict(line.slice(4, 4 + addrHexLen), 'address') >>> 0;
      const dataLen = byteCount - addrBytesLen - 1;
      const dataStart = 4 + addrHexLen;
      const payload = new Uint8Array(dataLen);

      for (let i = 0; i < dataLen; i += 1) {
        payload[i] = parseHexStrict(line.slice(dataStart + i * 2, dataStart + i * 2 + 2), 'data byte');
      }

      chunks.push({ address, data: payload });
      if (dataLen > 0) {
        if (address < minAddress) minAddress = address;
        const end = (address + dataLen - 1) >>> 0;
        if (end > maxAddress) maxAddress = end;
      }
      dataRecordCount += 1;
      dataByteCount += dataLen;
    }
  }

  if (dataRecordCount === 0 || maxAddress < 0 || !Number.isFinite(minAddress)) {
    throw new Error('No S1/S2/S3 data records were found in this S-Record file.');
  }

  const origin = trimLeading ? minAddress : 0;
  const outputSize = maxAddress - origin + 1;

  if (outputSize <= 0 || outputSize > MAX_BINARY_SPAN_BYTES) {
    throw new Error(
      `Decoded address span (${outputSize.toLocaleString()} bytes) exceeds the 64 MB browser limit. Try enabling "Trim Leading Empty Space".`
    );
  }

  const bytes = new Uint8Array(outputSize);
  if (padByte !== 0) {
    bytes.fill(padByte);
  }

  for (const chunk of chunks) {
    bytes.set(chunk.data, chunk.address - origin);
  }

  return {
    bytes,
    byteLength: bytes.byteLength,
    dataByteCount,
    recordCount: dataRecordCount,
    minAddress: minAddress >>> 0,
    maxAddress: maxAddress >>> 0,
    headerText,
    checksumWarnings,
    crc32: crc32(bytes),
  };
}

function uint8ToBase64(bytes) {
  const CHUNK_SIZE = 8192;
  let binaryStr = '';
  for (let i = 0; i < bytes.length; i += CHUNK_SIZE) {
    const slice = bytes.subarray(i, i + CHUNK_SIZE);
    binaryStr += String.fromCharCode.apply(null, slice);
  }
  if (typeof btoa === 'function') {
    return btoa(binaryStr);
  }
  return Buffer.from(bytes).toString('base64');
}

function base64ToUint8(b64) {
  const cleaned = b64.replace(/\s+/g, '');
  if (typeof atob === 'function') {
    const bin = atob(cleaned);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  }
  return new Uint8Array(Buffer.from(cleaned, 'base64'));
}

function escapeXmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function unescapeXml(value) {
  return String(value)
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function parseAttributes(attrString) {
  const attrs = {};
  const re = /([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let match;
  while ((match = re.exec(attrString)) !== null) {
    attrs[match[1]] = unescapeXml(match[2] ?? match[3] ?? '');
  }
  return attrs;
}

/**
 * Convert binary bytes into XML (supports 'structured', 'calibration', 'hexblocks', and 'base64' modes).
 */
export function binToXml(binaryData, options = {}) {
  if (!binaryData || binaryData.length === 0) {
    throw new Error('Binary input is empty.');
  }

  const mode = options.mode || 'structured';
  const wordSize = options.wordSize || 'uint16';
  const endianness = options.endianness === 'big' ? 'big' : 'little';
  const baseAddress = (options.baseAddress ?? 0) >>> 0;
  const silenceThreshold = Math.max(1, Number(options.silenceThreshold) || 16);
  const knownRanges = Array.isArray(options.knownRanges) ? options.knownRanges : [];
  const fileCrc = crc32(binaryData);

  if (mode === 'base64') {
    const b64 = uint8ToBase64(binaryData);
    const wrapped = b64.match(/.{1,76}/g)?.join('\n    ') || b64;
    const text = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      `<BinaryDocument format="base64" bytes="${binaryData.length}" baseAddress="${formatHexAddress(baseAddress, 4)}" crc32="${fileCrc}">`,
      '  <BinaryData encoding="base64">',
      `    ${wrapped}`,
      '  </BinaryData>',
      '</BinaryDocument>',
    ].join('\n');

    return {
      text,
      itemCount: 1,
      regionCount: 1,
      byteLength: binaryData.length,
      crc32: fileCrc,
    };
  }

  if (mode === 'hexblocks') {
    const lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      `<BinaryDocument format="hexblocks" bytes="${binaryData.length}" baseAddress="${formatHexAddress(baseAddress, 4)}" crc32="${fileCrc}">`,
    ];
    let itemCount = 0;
    for (let offset = 0; offset < binaryData.length; offset += 16) {
      const len = Math.min(16, binaryData.length - offset);
      const hexParts = [];
      for (let i = 0; i < len; i += 1) {
        hexParts.push(toHex2(binaryData[offset + i]));
      }
      lines.push(
        `  <Block offset="${formatHexAddress(baseAddress + offset, 4)}" length="${len}">${hexParts.join(' ')}</Block>`
      );
      itemCount += 1;
    }
    lines.push('</BinaryDocument>');
    return {
      text: lines.join('\n'),
      itemCount,
      regionCount: 1,
      byteLength: binaryData.length,
      crc32: fileCrc,
    };
  }

  // 'structured' or 'calibration' (XCAL-compatible <Calibration> root)
  const runs = findDefinedRuns(binaryData, silenceThreshold, knownRanges);
  if (runs.length === 0) {
    throw new Error('No non-silent data found above the selected silence threshold.');
  }

  const step = wordSize === 'uint32' ? 4 : wordSize === 'uint8' ? 1 : 2;
  const isCalibrationRoot = mode === 'calibration';
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    isCalibrationRoot
      ? `<Calibration version="1.0" bytes="${binaryData.length}" baseAddress="${formatHexAddress(baseAddress, 4)}" endianness="${endianness}" crc32="${fileCrc}">`
      : `<BinaryCalibration version="1.0" bytes="${binaryData.length}" baseAddress="${formatHexAddress(baseAddress, 4)}" endianness="${endianness}" crc32="${fileCrc}">`,
    `  <!-- Generated locally by Techolyze (silenceThreshold=${silenceThreshold}) -->`,
  ];

  let paramIndex = 1;
  for (let rIdx = 0; rIdx < runs.length; rIdx += 1) {
    const run = runs[rIdx];
    const regStart = formatHexAddress(baseAddress + run.start, 4);
    const regEnd = formatHexAddress(baseAddress + run.end, 4);
    if (!isCalibrationRoot) {
      lines.push(`  <Region id="Region_${rIdx + 1}" start="${regStart}" end="${regEnd}" bytes="${run.end - run.start + 1}">`);
    }
    const indent = isCalibrationRoot ? '  ' : '    ';

    let addr = run.start;
    while (addr <= run.end) {
      const remaining = run.end - addr + 1;
      const offsetHex = formatHexAddress(baseAddress + addr, 4);

      if (step === 4 && remaining >= 4) {
        const val =
          endianness === 'big'
            ? ((binaryData[addr] << 24) | (binaryData[addr + 1] << 16) | (binaryData[addr + 2] << 8) | binaryData[addr + 3]) >>> 0
            : (binaryData[addr] | (binaryData[addr + 1] << 8) | (binaryData[addr + 2] << 16) | (binaryData[addr + 3] << 24)) >>> 0;
        lines.push(
          `${indent}<Parameter name="Param_${paramIndex}" offset="${offsetHex}" type="uint32" endian="${endianness}" value="${val}" hex="0x${val.toString(16).toUpperCase().padStart(8, '0')}" />`
        );
        addr += 4;
      } else if (step >= 2 && remaining >= 2) {
        const val =
          endianness === 'big'
            ? (binaryData[addr] << 8) | binaryData[addr + 1]
            : binaryData[addr] | (binaryData[addr + 1] << 8);
        lines.push(
          `${indent}<Parameter name="Param_${paramIndex}" offset="${offsetHex}" type="uint16" endian="${endianness}" value="${val}" hex="0x${val.toString(16).toUpperCase().padStart(4, '0')}" />`
        );
        addr += 2;
      } else {
        const val = binaryData[addr];
        lines.push(
          `${indent}<Parameter name="Param_${paramIndex}" offset="${offsetHex}" type="uint8" value="${val}" hex="0x${toHex2(val)}" />`
        );
        addr += 1;
      }
      paramIndex += 1;
    }

    if (!isCalibrationRoot) {
      lines.push('  </Region>');
    }
  }

  lines.push(isCalibrationRoot ? '</Calibration>' : '</BinaryCalibration>');

  return {
    text: lines.join('\n'),
    itemCount: paramIndex - 1,
    regionCount: runs.length,
    byteLength: binaryData.length,
    crc32: fileCrc,
  };
}

function writeWordToMemory(memory, address, numValue, type, endianness) {
  let highest = address;
  const val = Number(numValue);
  if (!Number.isFinite(val)) return highest;

  if (type === 'uint8' || type === 'byte') {
    memory.set(address, val & 0xff);
    highest = address;
  } else if (type === 'uint16' || type === 'word') {
    if (endianness === 'big') {
      memory.set(address, (val >>> 8) & 0xff);
      memory.set(address + 1, val & 0xff);
    } else {
      memory.set(address, val & 0xff);
      memory.set(address + 1, (val >>> 8) & 0xff);
    }
    highest = address + 1;
  } else if (type === 'uint32' || type === 'dword') {
    if (endianness === 'big') {
      memory.set(address, (val >>> 24) & 0xff);
      memory.set(address + 1, (val >>> 16) & 0xff);
      memory.set(address + 2, (val >>> 8) & 0xff);
      memory.set(address + 3, val & 0xff);
    } else {
      memory.set(address, val & 0xff);
      memory.set(address + 1, (val >>> 8) & 0xff);
      memory.set(address + 2, (val >>> 16) & 0xff);
      memory.set(address + 3, (val >>> 24) & 0xff);
    }
    highest = address + 3;
  }
  return highest;
}

/**
 * Parse XML into a binary Uint8Array.
 * Supports:
 * 1) <BinaryData encoding="base64">...</BinaryData>
 * 2) <Block offset="0x...">E5 01 ...</Block>
 * 3) <Parameter offset="0x..." type="uint8|uint16|uint32" endian="little|big" value="..." />
 * 4) <Table offset="0x..." type="..." endian="..."><Values>...</Values></Table>
 */
export function xmlToBin(xmlText, options = {}) {
  if (!xmlText || !xmlText.trim()) {
    throw new Error('XML input is empty.');
  }

  const trimmed = xmlText.trim();
  if (!trimmed.startsWith('<')) {
    throw new Error('Input does not appear to be valid XML (must start with "<").');
  }

  const padByte = (options.padByte ?? 0x00) & 0xff;
  const defaultEndianness = options.defaultEndianness === 'big' ? 'big' : 'little';
  const stripped = trimmed.replace(/<!--[\s\S]*?-->/g, '');

  // 1. Check Base64 BinaryData element
  const b64Match = stripped.match(/<BinaryData\b([^>]*)>([\s\S]*?)<\/BinaryData>/i);
  if (b64Match) {
    const bytes = base64ToUint8(b64Match[2]);
    if (bytes.length === 0) {
      throw new Error('Base64 <BinaryData> element contains no bytes.');
    }
    return {
      bytes,
      byteLength: bytes.byteLength,
      detectedSchema: 'Base64 BinaryDocument',
      itemCount: 1,
      minAddress: 0,
      maxAddress: bytes.byteLength - 1,
      crc32: crc32(bytes),
    };
  }

  const memory = new Map();
  let minAddress = Infinity;
  let maxAddress = -1;
  let itemCount = 0;
  let detectedSchema = '';

  // 2. Check <Block offset="0x...">HEX</Block>
  const blockRe = /<Block\b([^>]*)>([\s\S]*?)<\/Block>/gi;
  let blockMatch;
  while ((blockMatch = blockRe.exec(stripped)) !== null) {
    const attrs = parseAttributes(blockMatch[1]);
    const baseAddr = parseHexAddressInput(attrs.offset || '0x0');
    const hexTokens = blockMatch[2].trim().split(/[\s,]+/).filter(Boolean);
    for (let i = 0; i < hexTokens.length; i += 1) {
      const b = parseHexStrict(hexTokens[i].replace(/^0x/i, ''), 'Block hex byte');
      const addr = (baseAddr + i) >>> 0;
      memory.set(addr, b & 0xff);
      if (addr < minAddress) minAddress = addr;
      if (addr > maxAddress) maxAddress = addr;
    }
    itemCount += 1;
    detectedSchema = 'HexBlocks XML';
  }

  // 3. Check <Parameter ... />
  const paramRe = /<Parameter\b([^>]*?)\/?>/gi;
  let paramMatch;
  while ((paramMatch = paramRe.exec(stripped)) !== null) {
    const attrs = parseAttributes(paramMatch[1]);
    if (!attrs.offset || (attrs.value === undefined && attrs.hex === undefined)) {
      continue;
    }
    const addr = parseHexAddressInput(attrs.offset);
    const type = (attrs.type || 'uint8').toLowerCase();
    const endian = (attrs.endian || attrs.endianness || defaultEndianness).toLowerCase() === 'big' ? 'big' : 'little';
    const rawVal = attrs.value !== undefined ? attrs.value : attrs.hex;
    const numVal = String(rawVal).trim().toLowerCase().startsWith('0x')
      ? Number.parseInt(String(rawVal).trim().slice(2), 16)
      : Number(rawVal);

    const endAddr = writeWordToMemory(memory, addr, numVal, type, endian);
    if (addr < minAddress) minAddress = addr;
    if (endAddr > maxAddress) maxAddress = endAddr;
    itemCount += 1;
    detectedSchema = detectedSchema ? `${detectedSchema} + Parameters` : 'Calibration / Parameter XML';
  }

  // 4. Check <Table ...><Values>...</Values></Table>
  const tableRe = /<Table\b([^>]*)>[\s\S]*?<Values\b[^>]*>([\s\S]*?)<\/Values>[\s\S]*?<\/Table>/gi;
  let tableMatch;
  while ((tableMatch = tableRe.exec(stripped)) !== null) {
    const attrs = parseAttributes(tableMatch[1]);
    if (!attrs.offset) continue;
    let addr = parseHexAddressInput(attrs.offset);
    const type = (attrs.type || 'uint8').toLowerCase();
    const endian = (attrs.endian || attrs.endianness || defaultEndianness).toLowerCase() === 'big' ? 'big' : 'little';
    const stride = type === 'uint32' || type === 'dword' ? 4 : type === 'uint16' || type === 'word' ? 2 : 1;

    const vals = tableMatch[2]
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);

    for (const v of vals) {
      const numVal = v.toLowerCase().startsWith('0x') ? Number.parseInt(v.slice(2), 16) : Number(v);
      const endAddr = writeWordToMemory(memory, addr, numVal, type, endian);
      if (addr < minAddress) minAddress = addr;
      if (endAddr > maxAddress) maxAddress = endAddr;
      addr += stride;
    }
    itemCount += 1;
    detectedSchema = detectedSchema || 'Calibration Table XML';
  }

  if (memory.size === 0 || maxAddress < 0) {
    throw new Error(
      'No supported binary elements found (<BinaryData encoding="base64">, <Block offset="...">, <Parameter offset="..." value="...">, or <Table>).'
    );
  }

  const outputSize = maxAddress + 1;
  if (outputSize > MAX_BINARY_SPAN_BYTES) {
    throw new Error(`Decoded binary size (${outputSize.toLocaleString()} bytes) exceeds the 64 MB browser limit.`);
  }

  const bytes = new Uint8Array(outputSize);
  if (padByte !== 0) {
    bytes.fill(padByte);
  }
  for (const [addr, val] of memory.entries()) {
    bytes[addr] = val;
  }

  return {
    bytes,
    byteLength: bytes.byteLength,
    detectedSchema,
    itemCount,
    minAddress: Number.isFinite(minAddress) ? minAddress >>> 0 : 0,
    maxAddress: maxAddress >>> 0,
    crc32: crc32(bytes),
  };
}

/**
 * Convert XCAL (Intel HEX or XML) to clean formatted XML.
 */
export function xcalToXml(xcalText, options = {}) {
  if (!xcalText || !xcalText.trim()) {
    throw new Error('XCAL input is empty.');
  }

  const isXml = xcalText.trim().startsWith('<');
  let bytes;
  let baseAddress = 0;
  let sourceFormat = 'Intel HEX XCAL';

  if (isXml) {
    const parsed = xmlToBin(xcalText, { padByte: 0xff });
    bytes = parsed.bytes;
    sourceFormat = `XML XCAL (${parsed.detectedSchema})`;
  } else {
    const parsed = intelHexToBin(xcalText, { padByte: 0xff, trimLeading: Boolean(options.trimLeading) });
    bytes = parsed.bytes;
    baseAddress = options.trimLeading ? parsed.minAddress : 0;
  }

  const result = binToXml(bytes, {
    mode: options.mode || 'structured',
    wordSize: options.wordSize || 'uint16',
    endianness: options.endianness || 'little',
    baseAddress,
    silenceThreshold: options.silenceThreshold ?? 16,
  });

  return {
    ...result,
    sourceFormat,
  };
}

/**
 * Convert XML to XCAL (Intel HEX .xcal or Calibration XML .xcal).
 */
export function xmlToXcal(xmlText, options = {}) {
  const parsed = xmlToBin(xmlText, { padByte: 0xff, defaultEndianness: options.endianness || 'little' });
  const outputFormat = options.outputFormat || 'hex';
  const silenceThreshold = Math.max(1, Number(options.silenceThreshold) || 16);
  const baseAddress = (options.baseAddress ?? 0) >>> 0;

  if (outputFormat === 'xml') {
    const xmlRes = binToXml(parsed.bytes, {
      mode: 'calibration',
      wordSize: options.wordSize || 'uint16',
      endianness: options.endianness || 'little',
      baseAddress,
      silenceThreshold,
    });
    return {
      text: xmlRes.text,
      outputFormat: 'Calibration XML (.xcal)',
      recordCount: xmlRes.itemCount,
      byteLength: parsed.byteLength,
      crc32: parsed.crc32,
    };
  }

  const hexRes = binToIntelHex(parsed.bytes, {
    baseAddress,
    sparse: true,
    silenceThreshold,
  });
  return {
    text: hexRes.text,
    outputFormat: 'Intel HEX (.xcal)',
    recordCount: hexRes.recordCount,
    byteLength: parsed.byteLength,
    crc32: parsed.crc32,
  };
}

function suggestGridDimensions(elementCount) {
  if (elementCount <= 1) return { rows: 1, cols: 1 };
  const presets = [
    [16, 16],
    [12, 12],
    [10, 10],
    [8, 8],
    [16, 8],
    [8, 16],
  ];
  for (const [r, c] of presets) {
    if (elementCount % (r * c) === 0 && elementCount === r * c) {
      return { rows: r, cols: c };
    }
  }
  for (const c of [16, 12, 8, 4]) {
    if (elementCount >= c && elementCount % c === 0) {
      return { rows: Math.min(32, elementCount / c), cols: c };
    }
  }
  return { rows: 1, cols: Math.min(64, elementCount) };
}

/**
 * Scan a binary calibration file for candidate map regions to seed a TunerPro XDF definition.
 */
export function detectBinRegionsForXdf(binaryData, options = {}) {
  if (!binaryData || binaryData.length === 0) {
    throw new Error('Binary file is empty.');
  }

  const silenceThreshold = Math.max(4, Number(options.silenceThreshold) || 16);
  const minRegionBytes = Math.max(2, Number(options.minRegionBytes) || 8);
  const maxRegions = Math.min(100, Math.max(1, Number(options.maxRegions) || 40));

  const runs = findDefinedRuns(binaryData, silenceThreshold, []);
  const filtered = runs.filter((r) => r.end - r.start + 1 >= minRegionBytes).slice(0, maxRegions);

  return filtered.map((run, idx) => {
    const size = run.end - run.start + 1;
    const elementBits = size >= 4 && size % 2 === 0 ? 16 : 8;
    const elemBytes = elementBits / 8;
    const elemCount = Math.max(1, Math.floor(size / elemBytes));
    const dims = suggestGridDimensions(elemCount);

    let minVal = 255;
    let maxVal = 0;
    const unique = new Set();
    for (let i = run.start; i <= run.end; i += 1) {
      const b = binaryData[i];
      if (b < minVal) minVal = b;
      if (b > maxVal) maxVal = b;
      unique.add(b);
    }

    return {
      id: `map_${idx + 1}`,
      title: `Detected Map ${idx + 1} (${formatHexAddress(run.start, 4)})`,
      offsetHex: formatHexAddress(run.start, 4),
      size,
      rows: dims.rows,
      cols: dims.cols,
      elementBits,
      endianness: 'little',
      uniqueBytes: unique.size,
      byteRange: `${minVal}..${maxVal}`,
      enabled: true,
    };
  });
}

/**
 * Generate a standards-compliant TunerPro XDFFORMAT v1.70 XML definition file from map definitions.
 */
export function generateTunerProXdf(maps, options = {}) {
  const activeMaps = (maps || []).filter((m) => m.enabled !== false);
  if (activeMaps.length === 0) {
    throw new Error('Enable or add at least one map/constant before generating an XDF file.');
  }

  const title = escapeXmlAttr(options.title || 'Auto-Generated Calibration XDF');
  const author = escapeXmlAttr(options.author || 'Techolyze');
  const binSizeHex = formatHexAddress(options.binSize || 0x10000, 6);
  const baseOffsetHex = formatHexAddress(parseHexAddressInput(options.baseOffset || '0x0'), 4);

  const lines = [
    '<!-- Generated locally by Techolyze BIN to XDF Generator -->',
    '<XDFFORMAT version="1.70">',
    '  <XDFHEADER>',
    '    <flags>0x1</flags>',
    `    <deftitle>${title}</deftitle>`,
    `    <description>Skeleton TunerPro XDF generated from binary map analysis (${activeMaps.length} definitions). Verify scaling and axis factors before tuning.</description>`,
    `    <author>${author}</author>`,
    `    <BASEOFFSET offset="${baseOffsetHex}" subtract="0" />`,
    `    <DEFAULTS datasizeinbits="16" sigdigits="2" outputtype="1" signed="0" lsbfirst="1" float="0" />`,
    `    <REGION type="0xFFFFFFFF" startaddress="0x0" size="${binSizeHex}" regioncolor="0x0" regionflags="0x0" name="Binary File" desc="Full BIN image" />`,
    '  </XDFHEADER>',
  ];

  activeMaps.forEach((m, index) => {
    const addr = parseHexAddressInput(m.offsetHex || '0x0');
    const addrHex = formatHexAddress(addr, 4);
    const rows = Math.max(1, Number(m.rows) || 1);
    const cols = Math.max(1, Number(m.cols) || 1);
    const bits = Number(m.elementBits) === 32 ? 32 : Number(m.elementBits) === 8 ? 8 : 16;
    const lsbFirst = m.endianness === 'big' ? '0' : '1';
    const flagsHex = lsbFirst === '1' ? '0x1' : '0x0';
    const uid = `0x${(0x1000 + index).toString(16).toUpperCase()}`;
    const safeTitle = escapeXmlAttr(m.title || `Map_${index + 1}`);

    if (rows === 1 && cols === 1) {
      lines.push(`  <XDFCONSTANT uniqueid="${uid}">`);
      lines.push(`    <title>${safeTitle}</title>`);
      lines.push(`    <description>Auto-detected scalar at ${addrHex}</description>`);
      lines.push(`    <EMBEDDEDDATA mmedtypeflags="${flagsHex}" mmedaddress="${addrHex}" mmedelementsizebits="${bits}" />`);
      lines.push('    <MATH equation="X">');
      lines.push('      <VAR id="X" />');
      lines.push('    </MATH>');
      lines.push('  </XDFCONSTANT>');
    } else {
      const rowStride = cols * (bits / 8);
      const majorStrideBits = bits;
      const minorStrideBits = rowStride * 8;
      lines.push(`  <XDFTABLE uniqueid="${uid}" flags="0x0">`);
      lines.push(`    <title>${safeTitle}</title>`);
      lines.push(`    <description>${rows}x${cols} (${bits}-bit ${m.endianness === 'big' ? 'BE' : 'LE'}) region at ${addrHex}</description>`);
      lines.push('    <XDFAXIS id="x" uniqueid="0x0">');
      lines.push('      <EMBEDDEDDATA mmedelementsizebits="16" mmedmajorstridebits="0" mmedminorstridebits="0" />');
      lines.push(`      <indexcount>${cols}</indexcount>`);
      lines.push('      <datatype>0</datatype>');
      lines.push('      <unittype>0</unittype>');
      lines.push('      <DALINK index="0" />');
      lines.push('      <MATH equation="X"><VAR id="X" /></MATH>');
      lines.push('    </XDFAXIS>');
      lines.push('    <XDFAXIS id="y" uniqueid="0x0">');
      lines.push('      <EMBEDDEDDATA mmedelementsizebits="16" mmedmajorstridebits="0" mmedminorstridebits="0" />');
      lines.push(`      <indexcount>${rows}</indexcount>`);
      lines.push('      <datatype>0</datatype>');
      lines.push('      <unittype>0</unittype>');
      lines.push('      <DALINK index="0" />');
      lines.push('      <MATH equation="X"><VAR id="X" /></MATH>');
      lines.push('    </XDFAXIS>');
      lines.push('    <XDFAXIS id="z">');
      lines.push(
        `      <EMBEDDEDDATA mmedtypeflags="${flagsHex}" mmedaddress="${addrHex}" mmedelementsizebits="${bits}" mmedrowcount="${rows}" mmedcolcount="${cols}" mmedmajorstridebits="${majorStrideBits}" mmedminorstridebits="${minorStrideBits}" />`
      );
      lines.push('      <decimalpl>2</decimalpl>');
      lines.push('      <min>0.000000</min>');
      lines.push('      <max>65535.000000</max>');
      lines.push('      <outputtype>1</outputtype>');
      lines.push('      <MATH equation="X">');
      lines.push('        <VAR id="X" />');
      lines.push('      </MATH>');
      lines.push('    </XDFAXIS>');
      lines.push('  </XDFTABLE>');
    }
  });

  lines.push('</XDFFORMAT>');
  return {
    text: lines.join('\n'),
    mapCount: activeMaps.length,
  };
}

/**
 * Sample data generators for 1-click "Load Sample" demos on every converter.
 */
export function createSampleBin() {
  const bytes = new Uint8Array(96);
  bytes.fill(0xff);
  // Region 1 at 0x0000 (16 bytes)
  const region1 = [0xe5, 0x01, 0x2e, 0xe5, 0x1f, 0x00, 0x12, 0x34, 0x56, 0x78, 0x9a, 0xbc, 0xde, 0xf0, 0x11, 0x22];
  bytes.set(region1, 0x00);
  // Region 2 at 0x0030 (32 bytes - e.g. 4x4 16-bit table)
  const region2 = [
    0x10, 0x27, 0x20, 0x4e, 0x30, 0x75, 0x40, 0x9c,
    0x50, 0xc3, 0x60, 0xea, 0x70, 0x11, 0x80, 0x38,
    0x90, 0x5f, 0xa0, 0x86, 0xb0, 0xad, 0xc0, 0xd4,
    0xd0, 0xfb, 0xe0, 0x22, 0xf0, 0x49, 0x00, 0x70,
  ];
  bytes.set(region2, 0x30);
  return bytes;
}

export function createSampleIntelHex() {
  return binToIntelHex(createSampleBin(), { baseAddress: 0x0000, bytesPerLine: 16, sparse: true, silenceThreshold: 16 }).text;
}

export function createSampleSrec() {
  return binToSrec(createSampleBin().slice(0, 64), { baseAddress: 0x1000, bytesPerLine: 16, headerText: 'SAMPLE_ECU' }).text;
}

export function createSampleXml() {
  return binToXml(createSampleBin(), { mode: 'structured', wordSize: 'uint16', endianness: 'little', silenceThreshold: 16 }).text;
}

export function createSampleXcal() {
  return binToXml(createSampleBin(), { mode: 'calibration', wordSize: 'uint16', endianness: 'little', silenceThreshold: 16 }).text;
}
