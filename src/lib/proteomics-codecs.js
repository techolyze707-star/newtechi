/**
 * Pure client-side Mass Spectrometry & Proteomics Codecs.
 * Supports MGF (Mascot Generic Format), mzML (HUPO-PSI XML, 32/64-bit, zlib),
 * mzXML (legacy big-endian interleaved peaks, 32/64-bit, zlib), and CSV peak exports.
 */

import { XMLParser } from 'fast-xml-parser';

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  isArray: (name) =>
    ['spectrum', 'cvParam', 'binaryDataArray', 'precursor', 'selectedIon', 'scan', 'precursorMz'].includes(name),
});

function base64ToUint8Array(base64Str) {
  const clean = String(base64Str || '').replace(/\s+/g, '');
  if (!clean) return new Uint8Array(0);
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function uint8ArrayToBase64(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

async function inflateZlibBytes(bytes) {
  if (!bytes || bytes.length === 0) return new Uint8Array(0);
  if (typeof DecompressionStream !== 'function') {
    throw new Error('Zlib decompression requires a modern browser with DecompressionStream support.');
  }
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
  const buffer = await new Response(stream).arrayBuffer();
  return new Uint8Array(buffer);
}

function decodeFloatBuffer(bytes, precisionBits = 64, littleEndian = true) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const stride = precisionBits === 32 ? 4 : 8;
  const count = Math.floor(bytes.byteLength / stride);
  const out = new Array(count);

  for (let i = 0; i < count; i += 1) {
    out[i] =
      precisionBits === 32
        ? view.getFloat32(i * 4, littleEndian)
        : view.getFloat64(i * 8, littleEndian);
  }
  return out;
}

// ---------------------------------------------------------------------------
// MGF Parser & Serializer
// ---------------------------------------------------------------------------

export function parseMgf(mgfText) {
  if (!mgfText || !String(mgfText).trim()) {
    throw new Error('MGF input is empty.');
  }

  const parts = String(mgfText).split(/BEGIN IONS/i);
  const spectra = [];

  for (let i = 1; i < parts.length; i += 1) {
    const blockText = parts[i].split(/END IONS/i)[0];
    if (!blockText) continue;

    const lines = blockText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    let title = '';
    let pepmass = '';
    let precursorIntensity = '';
    let charge = '';
    let rtInSeconds = '';
    let scans = '';
    const mz = [];
    const intensity = [];

    for (const line of lines) {
      if (line.startsWith('#') || line.startsWith(';')) continue;
      if (line.includes('=')) {
        const eqIdx = line.indexOf('=');
        const key = line.slice(0, eqIdx).trim().toUpperCase();
        const val = line.slice(eqIdx + 1).trim();
        if (key === 'TITLE') title = val;
        else if (key === 'PEPMASS') {
          const tokens = val.split(/\s+/);
          pepmass = tokens[0] || '';
          precursorIntensity = tokens[1] || '';
        } else if (key === 'CHARGE') {
          const m = val.match(/(\d+)/);
          charge = m ? `${m[1]}+` : val;
        } else if (key === 'RTINSECONDS') {
          rtInSeconds = val;
        } else if (key === 'SCANS') {
          scans = val;
        }
        continue;
      }

      const pair = line.split(/\s+/);
      if (pair.length < 2) continue;
      const mzVal = Number(pair[0]);
      const intVal = Number(pair[1]);
      if (Number.isFinite(mzVal) && Number.isFinite(intVal)) {
        mz.push(mzVal);
        intensity.push(intVal);
      }
    }

    if (!mz.length) continue;

    spectra.push({
      index: spectra.length,
      id: `scan=${scans || spectra.length + 1}`,
      title: title || `Spectrum ${spectra.length + 1}`,
      msLevel: 2,
      rtSeconds: rtInSeconds ? Number.parseFloat(rtInSeconds) || 0 : null,
      pepmass: pepmass ? Number.parseFloat(pepmass) || null : null,
      precursorIntensity: precursorIntensity ? Number.parseFloat(precursorIntensity) || null : null,
      charge,
      mz,
      intensity,
    });
  }

  if (!spectra.length) {
    throw new Error('No valid spectra found. Ensure the MGF file contains BEGIN IONS / END IONS blocks with m/z intensity pairs.');
  }

  return spectra;
}

// ---------------------------------------------------------------------------
// mzML Parser (HUPO-PSI XML, 32/64-bit, none/zlib)
// ---------------------------------------------------------------------------

function findCvParam(cvList, accession) {
  if (!Array.isArray(cvList)) return null;
  return cvList.find((p) => p && p['@_accession'] === accession) || null;
}

export async function parseMzml(mzmlText) {
  if (!mzmlText || !String(mzmlText).trim()) {
    throw new Error('mzML input is empty.');
  }

  const doc = xmlParser.parse(mzmlText);
  const mzMLNode = doc.mzML || doc.indexedmzML?.mzML;
  const specList = mzMLNode?.run?.spectrumList?.spectrum;

  if (!Array.isArray(specList) || !specList.length) {
    throw new Error('No <spectrum> elements found inside this mzML document.');
  }

  const spectra = [];

  for (let i = 0; i < specList.length; i += 1) {
    const spec = specList[i];
    const specCv = spec.cvParam || [];

    const msLevelParam = findCvParam(specCv, 'MS:1000511');
    const msLevel = msLevelParam ? Number.parseInt(msLevelParam['@_value'], 10) || 2 : 2;
    const titleParam = findCvParam(specCv, 'MS:1000796');
    const title = titleParam?.['@_value'] || spec['@_id'] || `Spectrum ${i + 1}`;

    // Retention time from scanList.scan[0].cvParam
    let rtSeconds = null;
    const scanArr = spec.scanList?.scan;
    const firstScan = Array.isArray(scanArr) ? scanArr[0] : scanArr;
    if (firstScan?.cvParam) {
      const rtParam = findCvParam(firstScan.cvParam, 'MS:1000016');
      if (rtParam && rtParam['@_value'] !== undefined) {
        let rtVal = Number.parseFloat(rtParam['@_value']);
        if (!Number.isNaN(rtVal)) {
          if (rtParam['@_unitAccession'] === 'UO:0000031') {
            rtVal *= 60; // minutes -> seconds
          }
          rtSeconds = Number(rtVal.toFixed(3));
        }
      }
    }

    // Precursor info
    let pepmass = null;
    let precursorIntensity = null;
    let charge = '';
    const firstPrecursor = Array.isArray(spec.precursorList?.precursor)
      ? spec.precursorList.precursor[0]
      : spec.precursorList?.precursor;
    const firstIon = Array.isArray(firstPrecursor?.selectedIonList?.selectedIon)
      ? firstPrecursor.selectedIonList.selectedIon[0]
      : firstPrecursor?.selectedIonList?.selectedIon;
    if (firstIon?.cvParam) {
      const mzCv = findCvParam(firstIon.cvParam, 'MS:1000744');
      const intCv = findCvParam(firstIon.cvParam, 'MS:1000042');
      const chgCv = findCvParam(firstIon.cvParam, 'MS:1000041');
      if (mzCv) pepmass = Number.parseFloat(mzCv['@_value']) || null;
      if (intCv) precursorIntensity = Number.parseFloat(intCv['@_value']) || null;
      if (chgCv && chgCv['@_value']) charge = `${chgCv['@_value']}+`;
    }

    // Binary arrays
    const bdaList = spec.binaryDataArrayList?.binaryDataArray || [];
    let mz = [];
    let intensity = [];

    for (const bda of bdaList) {
      const cv = bda.cvParam || [];
      const is64 = Boolean(findCvParam(cv, 'MS:1000523'));
      const is32 = Boolean(findCvParam(cv, 'MS:1000521'));
      const precision = is32 && !is64 ? 32 : 64;
      const isZlib = Boolean(findCvParam(cv, 'MS:1000574'));
      const isMz = Boolean(findCvParam(cv, 'MS:1000514'));
      const isIntensity = Boolean(findCvParam(cv, 'MS:1000515'));

      const rawBase64 = typeof bda.binary === 'object' ? bda.binary['#text'] : bda.binary;
      if (!rawBase64) continue;

      let bytes = base64ToUint8Array(rawBase64);
      if (isZlib) {
        bytes = await inflateZlibBytes(bytes);
      }
      const values = decodeFloatBuffer(bytes, precision, true);
      if (isMz) mz = values;
      else if (isIntensity) intensity = values;
    }

    if (!mz.length || !intensity.length) continue;

    const len = Math.min(mz.length, intensity.length);
    spectra.push({
      index: spectra.length,
      id: spec['@_id'] || `scan=${i + 1}`,
      title,
      msLevel,
      rtSeconds,
      pepmass,
      precursorIntensity,
      charge,
      mz: mz.slice(0, len),
      intensity: intensity.slice(0, len),
    });
  }

  if (!spectra.length) {
    throw new Error('No spectra with valid m/z and intensity binary arrays were found in this mzML file.');
  }

  return spectra;
}

// ---------------------------------------------------------------------------
// mzXML Parser (Big-Endian Interleaved <peaks>, nested <scan>)
// ---------------------------------------------------------------------------

function parseIsoDurationSeconds(rt = '') {
  const m = String(rt).match(/PT([\d.]+)S/i);
  if (m) return Number.parseFloat(m[1]);
  const num = Number.parseFloat(rt);
  return Number.isFinite(num) ? num : null;
}

export async function parseMzxml(mzxmlText) {
  if (!mzxmlText || !String(mzxmlText).trim()) {
    throw new Error('mzXML input is empty.');
  }

  const doc = xmlParser.parse(mzxmlText);
  const rootScans = doc.mzXML?.msRun?.scan;
  if (!Array.isArray(rootScans) || !rootScans.length) {
    throw new Error('No <scan> elements found inside this mzXML document.');
  }

  const flatScans = [];
  const collectScans = (scanList) => {
    for (const s of scanList) {
      if (!s) continue;
      flatScans.push(s);
      if (Array.isArray(s.scan) && s.scan.length) {
        collectScans(s.scan);
      }
    }
  };
  collectScans(rootScans);

  const spectra = [];

  for (const scan of flatScans) {
    const peaksNode = Array.isArray(scan.peaks) ? scan.peaks[0] : scan.peaks;
    if (!peaksNode) continue;

    const rawBase64 = typeof peaksNode === 'object' ? peaksNode['#text'] : peaksNode;
    if (!rawBase64 || !String(rawBase64).trim()) continue;

    const precision = Number.parseInt(peaksNode['@_precision'] || '32', 10) === 64 ? 64 : 32;
    const compressionType = String(peaksNode['@_compressionType'] || 'none').toLowerCase();
    const byteOrder = String(peaksNode['@_byteOrder'] || 'network').toLowerCase();
    const littleEndian = byteOrder === 'little';

    let bytes = base64ToUint8Array(rawBase64);
    if (compressionType === 'zlib') {
      bytes = await inflateZlibBytes(bytes);
    }

    const interleaved = decodeFloatBuffer(bytes, precision, littleEndian);
    const mz = [];
    const intensity = [];
    for (let i = 0; i + 1 < interleaved.length; i += 2) {
      mz.push(interleaved[i]);
      intensity.push(interleaved[i + 1]);
    }
    if (!mz.length) continue;

    const scanNum = scan['@_num'] || String(spectra.length + 1);
    const msLevel = Number.parseInt(scan['@_msLevel'] || '2', 10) || 2;
    const rtSeconds = scan['@_retentionTime'] ? parseIsoDurationSeconds(scan['@_retentionTime']) : null;

    const precNode = Array.isArray(scan.precursorMz) ? scan.precursorMz[0] : scan.precursorMz;
    const pepmass =
      precNode !== undefined
        ? Number.parseFloat(typeof precNode === 'object' ? precNode['#text'] : precNode) || null
        : null;
    const precursorIntensity =
      typeof precNode === 'object' && precNode['@_precursorIntensity']
        ? Number.parseFloat(precNode['@_precursorIntensity']) || null
        : null;
    const charge =
      typeof precNode === 'object' && precNode['@_precursorCharge']
        ? `${precNode['@_precursorCharge']}+`
        : '';

    spectra.push({
      index: spectra.length,
      id: `scan=${scanNum}`,
      title: `Scan ${scanNum} (MS${msLevel})`,
      msLevel,
      rtSeconds,
      pepmass,
      precursorIntensity,
      charge,
      mz,
      intensity,
    });
  }

  if (!spectra.length) {
    throw new Error('No <scan> elements with valid <peaks> arrays found in this mzXML file.');
  }

  return spectra;
}

// ---------------------------------------------------------------------------
// Exporters (MGF & CSV)
// ---------------------------------------------------------------------------

function filterSpectraPeaks(spectra, { msLevelFilter = 'all', minIntensity = 0, topNPeaks = 0 } = {}) {
  return spectra
    .filter((spec) => {
      if (msLevelFilter === 'ms2') return spec.msLevel === 2;
      if (msLevelFilter === 'ms1') return spec.msLevel === 1;
      return true;
    })
    .map((spec) => {
      let pairs = spec.mz.map((m, idx) => ({ mz: m, intensity: spec.intensity[idx] }));
      if (minIntensity > 0) {
        pairs = pairs.filter((p) => p.intensity >= minIntensity);
      }
      if (topNPeaks > 0 && pairs.length > topNPeaks) {
        pairs = [...pairs]
          .sort((a, b) => b.intensity - a.intensity)
          .slice(0, topNPeaks)
          .sort((a, b) => a.mz - b.mz);
      }
      return {
        ...spec,
        mz: pairs.map((p) => p.mz),
        intensity: pairs.map((p) => p.intensity),
      };
    })
    .filter((spec) => spec.mz.length > 0);
}

export function spectraToMgf(spectra, options = {}) {
  const filtered = filterSpectraPeaks(spectra, options);
  if (!filtered.length) {
    throw new Error('No spectra remain after applying the selected MS level / intensity filters.');
  }

  const blocks = filtered.map((spec) => {
    const lines = ['BEGIN IONS', `TITLE=${spec.title}`];
    if (spec.pepmass !== null && spec.pepmass !== undefined) {
      lines.push(
        spec.precursorIntensity
          ? `PEPMASS=${spec.pepmass} ${spec.precursorIntensity}`
          : `PEPMASS=${spec.pepmass}`
      );
    }
    if (spec.charge) lines.push(`CHARGE=${spec.charge}`);
    if (spec.rtSeconds !== null && spec.rtSeconds !== undefined) {
      lines.push(`RTINSECONDS=${spec.rtSeconds}`);
    }
    for (let i = 0; i < spec.mz.length; i += 1) {
      lines.push(`${spec.mz[i].toFixed(4)} ${spec.intensity[i].toFixed(2)}`);
    }
    lines.push('END IONS');
    return lines.join('\n');
  });

  return {
    text: blocks.join('\n\n'),
    spectrumCount: filtered.length,
    totalPeaks: filtered.reduce((sum, s) => sum + s.mz.length, 0),
  };
}

export function spectraToTabular(
  spectra,
  { mode = 'peaks', msLevelFilter = 'all', minIntensity = 0, topNPeaks = 0 } = {}
) {
  const filtered = filterSpectraPeaks(spectra, { msLevelFilter, minIntensity, topNPeaks });
  if (!filtered.length) {
    throw new Error('No spectra remain after applying the selected filters.');
  }

  if (mode === 'summary') {
    const headers = [
      'Spectrum ID',
      'Title',
      'MS Level',
      'RT (s)',
      'Precursor m/z',
      'Charge',
      'Peak Count',
      'Base Peak m/z',
      'Base Peak Intensity',
      'Total Ion Current (TIC)',
    ];
    const rows = filtered.map((spec) => {
      let maxInt = -1;
      let baseMz = 0;
      let tic = 0;
      for (let i = 0; i < spec.mz.length; i += 1) {
        tic += spec.intensity[i];
        if (spec.intensity[i] > maxInt) {
          maxInt = spec.intensity[i];
          baseMz = spec.mz[i];
        }
      }
      return {
        'Spectrum ID': spec.id,
        Title: spec.title,
        'MS Level': spec.msLevel,
        'RT (s)': spec.rtSeconds !== null ? spec.rtSeconds : '',
        'Precursor m/z': spec.pepmass !== null ? spec.pepmass : '',
        Charge: spec.charge || '',
        'Peak Count': spec.mz.length,
        'Base Peak m/z': baseMz.toFixed(4),
        'Base Peak Intensity': maxInt >= 0 ? maxInt.toFixed(2) : '',
        'Total Ion Current (TIC)': tic.toFixed(2),
      };
    });
    return {
      headers,
      rows,
      spectrumCount: filtered.length,
      totalPeaks: filtered.reduce((sum, s) => sum + s.mz.length, 0),
    };
  }

  const headers = [
    'Spectrum ID',
    'Title',
    'MS Level',
    'RT (s)',
    'Precursor m/z',
    'Charge',
    'Peak m/z',
    'Intensity',
  ];
  const rows = [];
  for (const spec of filtered) {
    for (let i = 0; i < spec.mz.length; i += 1) {
      rows.push({
        'Spectrum ID': spec.id,
        Title: spec.title,
        'MS Level': spec.msLevel,
        'RT (s)': spec.rtSeconds !== null ? spec.rtSeconds : '',
        'Precursor m/z': spec.pepmass !== null ? spec.pepmass : '',
        Charge: spec.charge || '',
        'Peak m/z': spec.mz[i].toFixed(4),
        Intensity: spec.intensity[i].toFixed(2),
      });
    }
  }

  return {
    headers,
    rows,
    spectrumCount: filtered.length,
    totalPeaks: rows.length,
  };
}

// ---------------------------------------------------------------------------
// Realistic Sample Fixtures (generated with real IEEE 754 float buffers)
// ---------------------------------------------------------------------------

export const SAMPLE_MGF_TEXT = `BEGIN IONS
TITLE=BSA_Tryptic_Digest.101.101.2
PEPMASS=582.3189 145000.0
CHARGE=2+
RTINSECONDS=842.5
175.1190 18420.5
262.1421 42150.0
412.2190 98210.4
582.3189 65400.2
724.3891 124500.8
END IONS

BEGIN IONS
TITLE=BSA_Tryptic_Digest.148.148.3
PEPMASS=480.6012 89200.0
CHARGE=3+
RTINSECONDS=1025.2
215.1045 12300.0
348.2010 54120.5
512.2881 77900.0
689.3540 31800.4
END IONS`;

function buildSampleMzmlText() {
  const mzArr = new Float64Array([175.119, 262.1421, 412.219, 582.3189, 724.3891]);
  const intArr = new Float64Array([18420.5, 42150.0, 98210.4, 65400.2, 124500.8]);
  const mzB64 = uint8ArrayToBase64(new Uint8Array(mzArr.buffer));
  const intB64 = uint8ArrayToBase64(new Uint8Array(intArr.buffer));

  return `<?xml version="1.0" encoding="UTF-8"?>
<mzML xmlns="http://psi.hupo.org/ms/mzml" version="1.1.0">
  <run id="sample_lcms_run">
    <spectrumList count="1">
      <spectrum index="0" id="scan=101" defaultArrayLength="5">
        <cvParam cvRef="MS" accession="MS:1000511" name="ms level" value="2"/>
        <cvParam cvRef="MS" accession="MS:1000796" name="spectrum title" value="BSA_Tryptic_Digest.101.101.2"/>
        <scanList count="1">
          <scan>
            <cvParam cvRef="MS" accession="MS:1000016" name="scan start time" value="842.5" unitCvRef="UO" unitAccession="UO:0000010" unitName="second"/>
          </scan>
        </scanList>
        <precursorList count="1">
          <precursor>
            <selectedIonList count="1">
              <selectedIon>
                <cvParam cvRef="MS" accession="MS:1000744" name="selected ion m/z" value="582.3189"/>
                <cvParam cvRef="MS" accession="MS:1000041" name="charge state" value="2"/>
              </selectedIon>
            </selectedIonList>
          </precursor>
        </precursorList>
        <binaryDataArrayList count="2">
          <binaryDataArray encodedLength="${mzB64.length}">
            <cvParam cvRef="MS" accession="MS:1000523" name="64-bit float"/>
            <cvParam cvRef="MS" accession="MS:1000576" name="no compression"/>
            <cvParam cvRef="MS" accession="MS:1000514" name="m/z array"/>
            <binary>${mzB64}</binary>
          </binaryDataArray>
          <binaryDataArray encodedLength="${intB64.length}">
            <cvParam cvRef="MS" accession="MS:1000523" name="64-bit float"/>
            <cvParam cvRef="MS" accession="MS:1000576" name="no compression"/>
            <cvParam cvRef="MS" accession="MS:1000515" name="intensity array"/>
            <binary>${intB64}</binary>
          </binaryDataArray>
        </binaryDataArrayList>
      </spectrum>
    </spectrumList>
  </run>
</mzML>`;
}

function buildSampleMzxmlText() {
  const pairs = [175.119, 18420.5, 262.1421, 42150.0, 412.219, 98210.4, 724.3891, 124500.8];
  const buf = new ArrayBuffer(pairs.length * 4);
  const view = new DataView(buf);
  pairs.forEach((v, idx) => view.setFloat32(idx * 4, v, false)); // Big-endian network byte order
  const b64 = uint8ArrayToBase64(new Uint8Array(buf));

  return `<?xml version="1.0" encoding="UTF-8"?>
<mzXML xmlns="http://sashimi.sourceforge.net/schema_revision/mzXML_3.2">
  <msRun scanCount="1">
    <scan num="101" msLevel="2" peaksCount="4" retentionTime="PT842.5S">
      <precursorMz precursorIntensity="145000.0" precursorCharge="2">582.3189</precursorMz>
      <peaks precision="32" byteOrder="network" pairOrder="m/z-int">${b64}</peaks>
    </scan>
  </msRun>
</mzXML>`;
}

export const SAMPLE_MZML_TEXT = buildSampleMzmlText();
export const SAMPLE_MZXML_TEXT = buildSampleMzxmlText();
