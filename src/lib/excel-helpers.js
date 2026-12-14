'use client';

import { downloadBlob } from '@/components/converters/BinaryConverterShell';

/**
 * Lazy-load SheetJS (`xlsx`) in the browser so SSR and non-Excel pages stay lean.
 */
async function loadXlsx() {
  const mod = await import('xlsx');
  return mod.utils ? mod : mod.default;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function cleanExcelCellValue(cell) {
  if (cell === undefined || cell === null) return '';
  if (cell instanceof Date && !Number.isNaN(cell.getTime())) {
    const yyyy = cell.getFullYear();
    const mm = pad2(cell.getMonth() + 1);
    const dd = pad2(cell.getDate());
    const hh = cell.getHours();
    const min = cell.getMinutes();
    const ss = cell.getSeconds();
    if (hh === 0 && min === 0 && ss === 0) {
      return `${yyyy}-${mm}-${dd}`;
    }
    return `${yyyy}-${mm}-${dd} ${pad2(hh)}:${pad2(min)}`;
  }
  return cell;
}

function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(`Unable to read ${file.name}.`));
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Parse an uploaded .xlsx, .xls, .ods, or .csv workbook into named sheets of { headers, rows }.
 * @param {File} file
 */
export async function readSpreadsheetFile(file) {
  const XLSX = await loadXlsx();
  const buffer = await readFileAsArrayBuffer(file);
  const workbook = XLSX.read(buffer, { type: 'array', cellDates: true });

  if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
    throw new Error('No worksheets found inside the uploaded file.');
  }

  const sheets = {};
  const validSheetNames = [];

  for (const sheetName of workbook.SheetNames) {
    const ws = workbook.Sheets[sheetName];
    if (!ws) continue;
    const rawMatrix = XLSX.utils.sheet_to_json(ws, {
      header: 1,
      defval: '',
      raw: true,
    });

    const nonEmptyRows = rawMatrix.filter(
      (row) => Array.isArray(row) && row.some((cell) => String(cell ?? '').trim() !== '')
    );

    if (nonEmptyRows.length < 2) continue;

    const seen = new Map();
    const headers = nonEmptyRows[0].map((col, idx) => {
      const base = String(col ?? '').trim() || `Column ${idx + 1}`;
      const count = (seen.get(base) || 0) + 1;
      seen.set(base, count);
      return count > 1 ? `${base} (${count})` : base;
    });

    const rows = nonEmptyRows.slice(1).map((cells) => {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = cleanExcelCellValue(cells[idx]);
      });
      return obj;
    });

    sheets[sheetName] = { headers, rows };
    validSheetNames.push(sheetName);
  }

  if (validSheetNames.length === 0) {
    throw new Error('The uploaded spreadsheet contains no sheets with headers and data rows.');
  }

  return {
    sheetNames: validSheetNames,
    sheets,
  };
}

/**
 * Export tabular headers + rows to an Excel workbook (.xlsx or .xls) with auto-fit column widths
 * and an optional Summary worksheet.
 */
export async function exportRowsToExcel(
  headers,
  rows,
  {
    sheetName = 'Calendar Events',
    filename = 'calendar-events.xlsx',
    bookType = 'xlsx',
    summaryRows = null,
  } = {}
) {
  const XLSX = await loadXlsx();
  const wb = XLSX.utils.book_new();

  const matrix = [headers, ...rows.map((r) => headers.map((h) => r[h] ?? ''))];
  const ws = XLSX.utils.aoa_to_sheet(matrix);

  // Auto-fit column widths (clamped 12..48 chars)
  ws['!cols'] = headers.map((header) => {
    let maxLen = String(header).length;
    for (let i = 0; i < Math.min(rows.length, 250); i += 1) {
      const val = String(rows[i][header] ?? '');
      const firstLineLen = val.split('\n')[0].length;
      if (firstLineLen > maxLen) maxLen = firstLineLen;
    }
    return { wch: Math.min(48, Math.max(12, maxLen + 3)) };
  });

  const safeSheetName = String(sheetName || 'Calendar Events').slice(0, 31) || 'Calendar Events';
  XLSX.utils.book_append_sheet(wb, ws, safeSheetName);

  if (Array.isArray(summaryRows) && summaryRows.length > 0) {
    const summaryWs = XLSX.utils.aoa_to_sheet(summaryRows);
    summaryWs['!cols'] = [{ wch: 26 }, { wch: 36 }];
    XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary');
  }

  const outArray = XLSX.write(wb, { bookType, type: 'array' });
  const mime =
    bookType === 'xls'
      ? 'application/vnd.ms-excel'
      : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  downloadBlob(outArray, filename, mime);
}

/**
 * Generate and download a ready-to-fill .xlsx sample schedule template.
 */
export async function downloadSampleExcelTemplate(
  headers,
  rows,
  filename = 'sample-schedule.xlsx',
  sheetName = 'Events'
) {
  await exportRowsToExcel(headers, rows, {
    sheetName,
    filename,
    bookType: 'xlsx',
  });
}
