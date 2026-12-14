/**
 * Pure client-side Nepali Font, Devanagari Unicode, Romanized Typing,
 * and Bikram Sambat (BS <-> AD) Date Codecs.
 * Zero external dependencies.
 */

export const NEPALI_MONTHS_EN = [
  'Baisakh',
  'Jestha',
  'Ashadh',
  'Shrawan',
  'Bhadra',
  'Ashwin',
  'Kartik',
  'Mangsir',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra',
];

export const NEPALI_MONTHS_NP = [
  'बैशाख',
  'जेठ',
  'असार',
  'साउन',
  'भदौ',
  'असोज',
  'कार्तिक',
  'मंसिर',
  'पुस',
  'माघ',
  'फागुन',
  'चैत',
];

export const NEPALI_DAYS_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const NEPALI_DAYS_NP = [
  'आइतबार',
  'सोमबार',
  'मंगलबार',
  'बुधबार',
  'बिहिबार',
  'शुक्रबार',
  'शनिबार',
];

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toNepaliDigits(value) {
  return String(value).replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);
}

// ---------------------------------------------------------------------------
// Bikram Sambat (BS) Month Days Table: 2000 BS - 2099 BS
// Anchor: 2000-01-01 BS == 1943-04-14 AD
// ---------------------------------------------------------------------------
export const BS_MONTH_DAYS = {
  2000: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2001: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2002: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2003: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2004: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2005: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2006: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2007: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2008: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  2009: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2010: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2011: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2012: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2013: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2014: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2015: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2016: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2017: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2018: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2019: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2020: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2021: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2022: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2023: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2024: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2025: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2026: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2027: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2028: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2029: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  2030: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2031: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2032: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2033: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2034: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2035: [30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  2036: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2037: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2038: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2039: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2040: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2041: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2042: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2043: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2044: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2045: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2046: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2047: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2048: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2049: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2050: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2051: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2052: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2053: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2054: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2055: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2056: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  2057: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2058: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2059: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2060: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2061: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2062: [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
  2063: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2064: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2065: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2066: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  2067: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2068: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2069: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2070: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2071: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2072: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2073: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2074: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2075: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2076: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2077: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 31, 32, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2083: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2084: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2085: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2086: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2087: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2088: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2089: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2090: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2091: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2092: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2093: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  2094: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2095: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2096: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2097: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2098: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2099: [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
};

const BS_ANCHOR_UTC_MS = Date.UTC(1943, 3, 14); // 1943-04-14 == 2000-01-01 BS
const MS_PER_DAY = 86400000;

export function getBsMonthDays(bsYear, bsMonth) {
  const months = BS_MONTH_DAYS[bsYear];
  if (!months) {
    throw new Error(`Supported BS year range is 2000–2099 (got ${bsYear}).`);
  }
  if (bsMonth < 1 || bsMonth > 12) {
    throw new Error(`Invalid BS month: ${bsMonth}.`);
  }
  return months[bsMonth - 1];
}

export function bsToAd(bsYear, bsMonth, bsDay) {
  const y = Number(bsYear);
  const m = Number(bsMonth);
  const d = Number(bsDay);
  const maxDay = getBsMonthDays(y, m);
  if (d < 1 || d > maxDay) {
    throw new Error(`Day ${d} is out of range for ${NEPALI_MONTHS_EN[m - 1]} ${y} (1–${maxDay}).`);
  }

  let totalDays = 0;
  for (let yr = 2000; yr < y; yr += 1) {
    const arr = BS_MONTH_DAYS[yr];
    for (let i = 0; i < 12; i += 1) totalDays += arr[i];
  }
  const curMonths = BS_MONTH_DAYS[y];
  for (let i = 0; i < m - 1; i += 1) {
    totalDays += curMonths[i];
  }
  totalDays += d - 1;

  const adDate = new Date(BS_ANCHOR_UTC_MS + totalDays * MS_PER_DAY);
  const adY = adDate.getUTCFullYear();
  const adM = adDate.getUTCMonth() + 1;
  const adD = adDate.getUTCDate();
  const dow = adDate.getUTCDay();
  const iso = `${adY}-${String(adM).padStart(2, '0')}-${String(adD).padStart(2, '0')}`;

  return {
    year: adY,
    month: adM,
    day: adD,
    iso,
    formatted: adDate.toLocaleDateString('en-US', {
      timeZone: 'UTC',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    weekdayEn: NEPALI_DAYS_EN[dow],
    weekdayNp: NEPALI_DAYS_NP[dow],
    bsFormattedEn: `${NEPALI_MONTHS_EN[m - 1]} ${d}, ${y}`,
    bsFormattedNp: `${toNepaliDigits(y)} ${NEPALI_MONTHS_NP[m - 1]} ${toNepaliDigits(d)}`,
  };
}

export function adToBs(adYear, adMonth, adDay) {
  const y = Number(adYear);
  const m = Number(adMonth);
  const d = Number(adDay);
  const targetMs = Date.UTC(y, m - 1, d);
  const checkDate = new Date(targetMs);
  if (
    checkDate.getUTCFullYear() !== y ||
    checkDate.getUTCMonth() + 1 !== m ||
    checkDate.getUTCDate() !== d
  ) {
    throw new Error(`Invalid Gregorian date: ${y}-${m}-${d}.`);
  }

  let remainingDays = Math.round((targetMs - BS_ANCHOR_UTC_MS) / MS_PER_DAY);
  if (remainingDays < 0) {
    throw new Error('Date is before 1943-04-14 AD (2000-01-01 BS).');
  }

  let bsYear = 2000;
  let bsMonth = 1;
  let bsDay = 1;
  let found = false;

  for (let yr = 2000; yr <= 2099; yr += 1) {
    const months = BS_MONTH_DAYS[yr];
    for (let mi = 0; mi < 12; mi += 1) {
      const len = months[mi];
      if (remainingDays < len) {
        bsYear = yr;
        bsMonth = mi + 1;
        bsDay = remainingDays + 1;
        found = true;
        break;
      }
      remainingDays -= len;
    }
    if (found) break;
  }

  if (!found) {
    throw new Error('Date exceeds supported range (up to 2099 BS / 2043 AD).');
  }

  const dow = checkDate.getUTCDay();
  const adIso = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const bsIso = `${bsYear}-${String(bsMonth).padStart(2, '0')}-${String(bsDay).padStart(2, '0')}`;

  return {
    year: bsYear,
    month: bsMonth,
    day: bsDay,
    bsIso,
    adIso,
    monthNameEn: NEPALI_MONTHS_EN[bsMonth - 1],
    monthNameNp: NEPALI_MONTHS_NP[bsMonth - 1],
    formattedEn: `${NEPALI_MONTHS_EN[bsMonth - 1]} ${bsDay}, ${bsYear} BS`,
    formattedNp: `${toNepaliDigits(bsYear)} ${NEPALI_MONTHS_NP[bsMonth - 1]} ${toNepaliDigits(bsDay)}`,
    weekdayEn: NEPALI_DAYS_EN[dow],
    weekdayNp: NEPALI_DAYS_NP[dow],
  };
}

export function calculateAgeFromAd(adIso) {
  const birth = new Date(`${adIso}T00:00:00Z`);
  if (Number.isNaN(birth.getTime())) return null;
  const now = new Date();
  let years = now.getUTCFullYear() - birth.getUTCFullYear();
  let months = now.getUTCMonth() - birth.getUTCMonth();
  let days = now.getUTCDate() - birth.getUTCDate();
  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0));
    days += prevMonth.getUTCDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years < 0) return null;
  return { years, months, days };
}

// ---------------------------------------------------------------------------
// Legacy Nepali Font Maps & Devanagari Reordering (Preeti, Kantipur, Fontasy Himali)
// ---------------------------------------------------------------------------

// Ordered multi-char & single-char Preeti -> Unicode replacements
const PREETI_TO_UNICODE_RULES = [
  // Multi-character clusters first
  ['cf]', 'ओ'],
  ['cf}', 'औ'],
  ['cf', 'आ'],
  ['O{', 'ई'],
  ['pm', 'ऊ'],
  ['P{', 'ऐ'],
  ['km', 'फ'],
  ['0f', 'ण'],
  ['If', 'क्ष'],
  ['if', 'ष'],
  ['z|', 'श्र'],
  ['qm', 'क्र'],
  ['u|', 'ग्र'],
  ['k|', 'प्र'],
  ['t|', 'त्र'],
  ['b|', 'द्र'],
  ['g|', 'न्र'],
  ['f]', 'ो'],
  ['f}', 'ौ'],
  ['!)', '०'],
  ['..', '॥'],
  ['|f', '्रा'],
  ['\\m', '्फ'],

  // Half consonants & conjunct glyphs
  ['S', 'क्'],
  ['V', 'ख्'],
  ['U', 'ग्'],
  ['£', 'घ्'],
  ['R', 'च्'],
  ['5', 'छ'],
  ['H', 'ज्'],
  ['´', 'झ्'],
  ['T', 'त्'],
  ['Y', 'थ्'],
  ['W', 'ध्'],
  ['G', 'न्'],
  ['K', 'प्'],
  ['A', 'ब्'],
  ['E', 'भ्'],
  ['D', 'म्'],
  ['N', 'ल्'],
  ['J', 'व्'],
  ['Z', 'श्'],
  ['I', 'ष्'],
  [':', 'स्'],
  ['X', 'ह्'],
  ['Q', 'क्त'],
  ['M', 'ं'],
  ['?', 'रु'],
  ['¿', 'रू'],
  ['¥', 'र्‍'],
  ['«', '्र'],

  // Independent vowels
  ['c', 'अ'],
  ['O', 'इ'],
  ['p', 'उ'],
  ['P', 'ए'],
  ['C', 'ऋ'],

  // Full consonants
  ['s', 'क'],
  ['v', 'ख'],
  ['u', 'ग'],
  ['3', 'घ'],
  ['ª', 'ङ'],
  ['r', 'च'],
  ['h', 'ज'],
  ['`', 'झ'],
  ['~', 'ञ'],
  ['6', 'ट'],
  ['7', 'ठ'],
  ['8', 'ड'],
  ['9', 'ढ'],
  ['t', 'त'],
  ['y', 'थ'],
  ['b', 'द'],
  ['w', 'ध'],
  ['g', 'न'],
  ['k', 'प'],
  ['a', 'ब'],
  ['e', 'भ'],
  ['d', 'म'],
  ['o', 'य'],
  ['/', 'र'],
  ['n', 'ल'],
  ['j', 'व'],
  ['z', 'श'],
  [';', 'स'],
  ['x', 'ह'],
  ['q', 'त्र'],
  ['1', 'ज्ञ'],
  ['4', 'द्व'],

  // Matras & modifiers
  ['f', 'ा'],
  ['l', 'ि'],
  ['L', 'ी'],
  ['\'', 'ु'],
  ['"', 'ू'],
  ['[', 'ृ'],
  [']', 'े'],
  ['}', 'ै'],
  ['+', 'ं'],
  ['F', 'ँ'],
  ['\\', '्'],
  ['|', '्र'],
  ['{', 'र्'],

  // Digits & punctuation
  ['!', '१'],
  ['@', '२'],
  ['#', '३'],
  ['$', '४'],
  ['%', '५'],
  ['^', '६'],
  ['&', '७'],
  ['*', '८'],
  ['(', '९'],
  ['0', 'ण'],
  ['.', '।'],
];

// Additional Kantipur overrides applied before shared Preeti pipeline
const KANTIPUR_OVERRIDES = [
  ['ç', 'क्र'],
  ['Í', 'त्र'],
  ['Î', 'ज्ञ'],
  ['=', '+'],
  ['–', '-'],
];

// Additional Fontasy Himali overrides applied before shared Preeti pipeline
const FONTASY_HIMALI_OVERRIDES = [
  ['Ì', 'क्र'],
  ['Í', 'त्र'],
  ['Î', 'क्ष'],
  ['Ï', 'श्र'],
  ['Ñ', 'द्य'],
  ['Ò', 'द्व'],
  ['Ó', 'द्ध'],
  ['Ô', 'त्त'],
  ['Õ', 'क्त'],
  ['Ö', 'ङ्क'],
  ['×', 'ङ्ग'],
  ['Ø', 'ह्म'],
  ['Ù', 'ह्य'],
  ['Ú', 'ह्र'],
];

// Devanagari visual-to-logical reordering after token replacement
function reorderDevanagariFromLegacy(rawUnicode) {
  let out = rawUnicode;

  // Normalize vowel combinations formed by partial glyphs
  out = out
    .replace(/अा/g, 'आ')
    .replace(/आे/g, 'ओ')
    .replace(/आै/g, 'औ')
    .replace(/अे/g, 'ए')
    .replace(/अै/g, 'ऐ')
    .replace(/इर्/g, 'ई')
    .replace(/ाे/g, 'ो')
    .replace(/ाै/g, 'ौ');

  // Move short-i (`ि`) from BEFORE consonant cluster to AFTER consonant cluster
  // Pattern: ि followed by (consonant + halant)* + consonant
  const cons = '[\u0915-\u0939\u0958-\u095F]';
  const shortIRegex = new RegExp(`ि((?:${cons}्)*${cons})`, 'g');
  out = out.replace(shortIRegex, '$1ि');

  // Move reph (`र्`) from AFTER consonant(+matra) to BEFORE consonant cluster
  // Pattern: ((consonant + halant)* + consonant + optional matra/modifier) followed by र्
  const matra = '[\u093E-\u094C\u0901-\u0903]?';
  const rephRegex = new RegExp(`((?:${cons}्)*${cons}${matra})र्`, 'g');
  out = out.replace(rephRegex, 'र्$1');

  // Clean accidental double halants
  out = out.replace(/््+/g, '्');
  return out;
}

function runLegacyToUnicode(text, overrides = []) {
  if (!text) return '';
  let input = String(text);
  for (const [src, dst] of overrides) {
    if (input.includes(src)) {
      input = input.split(src).join(dst);
    }
  }

  // Greedy left-to-right longest match
  const sortedRules = [...PREETI_TO_UNICODE_RULES].sort((a, b) => b[0].length - a[0].length);
  let raw = '';
  let i = 0;

  while (i < input.length) {
    let matched = false;
    for (const [token, uni] of sortedRules) {
      if (input.startsWith(token, i)) {
        raw += uni;
        i += token.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      raw += input[i];
      i += 1;
    }
  }

  return reorderDevanagariFromLegacy(raw);
}

export function preetiToUnicode(text) {
  return runLegacyToUnicode(text);
}

export function kantipurToUnicode(text) {
  return runLegacyToUnicode(text, KANTIPUR_OVERRIDES);
}

export function fontasyHimaliToUnicode(text) {
  return runLegacyToUnicode(text, FONTASY_HIMALI_OVERRIDES);
}

// Logical-to-visual reordering for Unicode -> Preeti/Kantipur
function reorderUnicodeToLegacy(unicodeText) {
  let out = String(unicodeText || '').replace(/\u200d/g, '');
  const cons = '[\u0915-\u0939\u0958-\u095F]';
  const matra = '[\u093E-\u094C\u0901-\u0903]?';

  // Move ि before its consonant cluster as placeholder token \uE001
  const shortIRegex = new RegExp(`((?:${cons}्)*${cons})ि`, 'g');
  out = out.replace(shortIRegex, '\uE001$1');

  // Move reph र् after its consonant(+matra) cluster as placeholder token \uE002
  const rephRegex = new RegExp(`र्((?:${cons}्)*${cons}${matra})`, 'g');
  out = out.replace(rephRegex, '$1\uE002');

  return out;
}

const UNICODE_TO_PREETI_RULES = [
  ['\uE001', 'l'],
  ['\uE002', '{'],
  ['क्ष', 'If'],
  ['त्र', 'q'],
  ['ज्ञ', '1'],
  ['श्र', 'z|'],
  ['क्र', 'qm'],
  ['ग्र', 'u|'],
  ['प्र', 'k|'],
  ['द्र', 'b|'],
  // Idiomatic half consonants in Preeti/Kantipur
  ['क्', 'S'],
  ['ख्', 'V'],
  ['ग्', 'U'],
  ['घ्', '£'],
  ['च्', 'R'],
  ['ज्', 'H'],
  ['झ्', '´'],
  ['त्', 'T'],
  ['थ्', 'Y'],
  ['ध्', 'W'],
  ['न्', 'G'],
  ['प्', 'K'],
  ['ब्', 'A'],
  ['भ्', 'E'],
  ['म्', 'D'],
  ['ल्', 'N'],
  ['व्', 'J'],
  ['श्', 'Z'],
  ['ष्', 'I'],
  ['स्', ':'],
  ['ह्', 'X'],
  ['अ', 'c'],
  ['आ', 'cf'],
  ['इ', 'O'],
  ['ई', 'O{'],
  ['उ', 'p'],
  ['ऊ', 'pm'],
  ['ए', 'P'],
  ['ऐ', 'P{'],
  ['ओ', 'cf]'],
  ['औ', 'cf}'],
  ['ऋ', 'C'],
  ['क', 's'],
  ['ख', 'v'],
  ['ग', 'u'],
  ['घ', '3'],
  ['ङ', 'ª'],
  ['च', 'r'],
  ['छ', '5'],
  ['ज', 'h'],
  ['झ', '`'],
  ['ञ', '~'],
  ['ट', '6'],
  ['ठ', '7'],
  ['ड', '8'],
  ['ढ', '9'],
  ['ण', '0f'],
  ['त', 't'],
  ['थ', 'y'],
  ['द', 'b'],
  ['ध', 'w'],
  ['न', 'g'],
  ['प', 'k'],
  ['फ', 'km'],
  ['ब', 'a'],
  ['भ', 'e'],
  ['म', 'd'],
  ['य', 'o'],
  ['र', '/'],
  ['ल', 'n'],
  ['व', 'j'],
  ['श', 'z'],
  ['ष', 'if'],
  ['स', ';'],
  ['ह', 'x'],
  ['ा', 'f'],
  ['ि', 'l'],
  ['ी', 'L'],
  ['ु', '\''],
  ['ू', '"'],
  ['ृ', '['],
  ['े', ']'],
  ['ै', '}'],
  ['ो', 'f]'],
  ['ौ', 'f}'],
  ['ं', '+'],
  ['ँ', 'F'],
  ['ः', ':'],
  ['्', '\\'],
  ['०', '!)'],
  ['१', '!'],
  ['२', '@'],
  ['३', '#'],
  ['४', '$'],
  ['५', '%'],
  ['६', '^'],
  ['७', '&'],
  ['८', '*'],
  ['९', '('],
  ['॥', '..'],
  ['।', '.'],
];

export function unicodeToPreeti(unicodeText) {
  if (!unicodeText) return '';
  let out = reorderUnicodeToLegacy(unicodeText);
  const ordered = [...UNICODE_TO_PREETI_RULES].sort((a, b) => b[0].length - a[0].length);
  for (const [uni, preeti] of ordered) {
    out = out.split(uni).join(preeti);
  }
  return out;
}

export function unicodeToKantipur(unicodeText) {
  // Kantipur shares Preeti's core keyboard map with minor conjunct adjustments
  return unicodeToPreeti(unicodeText);
}

// ---------------------------------------------------------------------------
// Syllable-Aware Romanized Nepali -> Devanagari Unicode
// ---------------------------------------------------------------------------

const ROMAN_CONSONANTS = [
  ['ksh', 'क्ष'],
  ['chh', 'छ'],
  ['gya', 'ज्ञ'],
  ['shr', 'श्र'],
  ['tth', 'ठ'],
  ['ddh', 'ढ'],
  ['kh', 'ख'],
  ['gh', 'घ'],
  ['ng', 'ङ'],
  ['ch', 'च'],
  ['jh', 'झ'],
  ['ny', 'ञ'],
  ['th', 'थ'],
  ['dh', 'ध'],
  ['ph', 'फ'],
  ['bh', 'भ'],
  ['sh', 'श'],
  ['Th', 'ठ'],
  ['Dh', 'ढ'],
  ['tt', 'ट'],
  ['dd', 'ड'],
  ['nn', 'ण'],
  ['tr', 'त्र'],
  ['k', 'क'],
  ['g', 'ग'],
  ['c', 'च'],
  ['j', 'ज'],
  ['T', 'ट'],
  ['D', 'ड'],
  ['N', 'ण'],
  ['t', 'त'],
  ['d', 'द'],
  ['n', 'न'],
  ['p', 'प'],
  ['f', 'फ'],
  ['b', 'ब'],
  ['m', 'म'],
  ['y', 'य'],
  ['r', 'र'],
  ['l', 'ल'],
  ['v', 'व'],
  ['w', 'व'],
  ['s', 'स'],
  ['h', 'ह'],
  ['x', 'क्ष'],
];

const ROMAN_VOWELS = [
  ['aa', { indep: 'आ', matra: 'ा' }],
  ['ii', { indep: 'ई', matra: 'ी' }],
  ['ee', { indep: 'ई', matra: 'ी' }],
  ['uu', { indep: 'ऊ', matra: 'ू' }],
  ['oo', { indep: 'ऊ', matra: 'ू' }],
  ['ai', { indep: 'ऐ', matra: 'ै' }],
  ['au', { indep: 'औ', matra: 'ौ' }],
  ['ou', { indep: 'औ', matra: 'ौ' }],
  ['ri', { indep: 'ऋ', matra: 'ृ' }],
  ['A', { indep: 'आ', matra: 'ा' }],
  ['I', { indep: 'ई', matra: 'ी' }],
  ['U', { indep: 'ऊ', matra: 'ू' }],
  ['a', { indep: 'अ', matra: '' }],
  ['i', { indep: 'इ', matra: 'ि' }],
  ['u', { indep: 'उ', matra: 'ु' }],
  ['e', { indep: 'ए', matra: 'े' }],
  ['o', { indep: 'ओ', matra: 'ो' }],
];

function matchTable(str, pos, table) {
  for (const entry of table) {
    if (str.startsWith(entry[0], pos)) {
      return entry;
    }
  }
  return null;
}

function convertRomanWord(word) {
  if (!word) return '';
  let out = '';
  let i = 0;

  while (i < word.length) {
    // Check punctuation / digits / modifiers first
    if (word.startsWith('**', i)) {
      out += 'ँ';
      i += 2;
      continue;
    }
    if (word[i] === '*' || word[i] === 'M') {
      out += 'ं';
      i += 1;
      continue;
    }
    if (word[i] === 'H') {
      out += 'ः';
      i += 1;
      continue;
    }
    if (word.startsWith('||', i)) {
      out += '॥';
      i += 2;
      continue;
    }
    if (word[i] === '|') {
      out += '।';
      i += 1;
      continue;
    }
    if (word[i] >= '0' && word[i] <= '9') {
      out += DEVANAGARI_DIGITS[Number(word[i])];
      i += 1;
      continue;
    }

    // Try matching a consonant (note: 'gya' includes 'a' at the end if exact)
    const consMatch = matchTable(word, i, ROMAN_CONSONANTS);
    if (consMatch) {
      const [romCons, devCons] = consMatch;
      i += romCons.length;

      // Special case: `gya` already carries inherent 'a'
      if (romCons === 'gya') {
        out += devCons;
        continue;
      }

      // Look ahead for vowel
      const vowelMatch = matchTable(word, i, ROMAN_VOWELS);
      if (vowelMatch) {
        const [romVowel, vInfo] = vowelMatch;
        out += devCons + vInfo.matra;
        i += romVowel.length;
      } else if (i < word.length && matchTable(word, i, ROMAN_CONSONANTS)) {
        // Consonant followed directly by another consonant -> conjunct halant
        out += `${devCons}्`;
      } else {
        // End of word consonant (Schwa deletion standard in Nepali)
        out += devCons;
      }
      continue;
    }

    // Try independent vowel
    const indepMatch = matchTable(word, i, ROMAN_VOWELS);
    if (indepMatch) {
      const [romVowel, vInfo] = indepMatch;
      out += vInfo.indep;
      i += romVowel.length;
      continue;
    }

    // Pass through unrecognized character
    out += word[i];
    i += 1;
  }

  return out;
}

export function romanizedToUnicode(input) {
  if (!input) return '';
  return String(input)
    .split(/(\s+)/)
    .map((token) => (/^\s+$/.test(token) ? token : convertRomanWord(token)))
    .join('');
}

export const NEPALI_SAMPLES = {
  'preeti-to-unicode': 'gd:t], g]kfn ;\'Gb/ b]z xf]. sd{ ug{\'k5{. ls;fg',
  'romanized-to-unicode': 'namaste nepal sundar desh ho | hami nepali houm |',
  'kantipur-to-unicode': 'gd:t], g]kfn ;\'Gb/ b]z xf].',
  'unicode-to-kantipur': 'नमस्ते, नेपाल सुन्दर देश हो। कर्म गर्नु पर्छ।',
  'fontasy-himali-to-unicode': 'gd:t], g]kfn ;\'Gb/ b]z xf].',
};
