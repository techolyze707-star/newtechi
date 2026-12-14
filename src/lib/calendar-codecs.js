/**
 * Pure client-side Calendar, Schedule & Contact Codecs.
 * Supports RFC 4180 CSV, RFC 5545 ICS, RFC 7265 jCal / FullCalendar / Google Calendar JSON,
 * and RFC 2426 / 6350 vCard (.vcf). Zero external dependencies.
 */

export const COMMON_TIMEZONES = [
  { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
  { value: 'floating', label: 'Floating / Local (No Timezone)' },
  { value: 'America/New_York', label: 'America/New_York (Eastern)' },
  { value: 'America/Chicago', label: 'America/Chicago (Central)' },
  { value: 'America/Denver', label: 'America/Denver (Mountain)' },
  { value: 'America/Los_Angeles', label: 'America/Los_Angeles (Pacific)' },
  { value: 'Europe/London', label: 'Europe/London (GMT/BST)' },
  { value: 'Europe/Paris', label: 'Europe/Paris (CET/CEST)' },
  { value: 'Europe/Berlin', label: 'Europe/Berlin (CET/CEST)' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai (GST)' },
  { value: 'Asia/Karachi', label: 'Asia/Karachi (PKT)' },
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST)' },
  { value: 'Asia/Singapore', label: 'Asia/Singapore (SGT)' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST)' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (AEST/AEDT)' },
];

export const ICS_EXPORT_COLUMNS = [
  { key: 'Title', essential: true },
  { key: 'Start Date', essential: true },
  { key: 'Start Time', essential: true },
  { key: 'End Date', essential: true },
  { key: 'End Time', essential: true },
  { key: 'All Day', essential: true },
  { key: 'Timezone', essential: false },
  { key: 'Duration', essential: false },
  { key: 'Location', essential: true },
  { key: 'Description', essential: true },
  { key: 'Status', essential: false },
  { key: 'Categories', essential: false },
  { key: 'Recurrence (RRULE)', essential: false },
  { key: 'Organizer', essential: false },
  { key: 'Attendees', essential: false },
  { key: 'URL', essential: false },
  { key: 'UID', essential: false },
];

export const SAMPLE_EVENTS_CSV = `Title,Start Date,Start Time,End Date,End Time,All Day,Location,Description,Categories
Q1 Product Roadmap Review,2026-03-10,09:30,2026-03-10,11:00,No,Conference Room B,"Review milestone targets, engineering capacity, and Q2 launch dates.",Planning
Design System Workshop,2026-03-12,14:00,2026-03-12,16:30,No,Zoom / Studio 2,Hands-on component audit and token migration session.,Design
Company Spring Summit,2026-03-20,,2026-03-21,,Yes,Austin Convention Center,Annual all-hands keynote and team breakout sessions.,Company`;

export const SAMPLE_EVENTS_TABLE = {
  headers: [
    'Title',
    'Start Date',
    'Start Time',
    'End Date',
    'End Time',
    'All Day',
    'Location',
    'Description',
    'Categories',
  ],
  rows: [
    {
      Title: 'Q1 Product Roadmap Review',
      'Start Date': '2026-03-10',
      'Start Time': '09:30',
      'End Date': '2026-03-10',
      'End Time': '11:00',
      'All Day': 'No',
      Location: 'Conference Room B',
      Description: 'Review milestone targets, engineering capacity, and Q2 launch dates.',
      Categories: 'Planning',
    },
    {
      Title: 'Design System Workshop',
      'Start Date': '2026-03-12',
      'Start Time': '14:00',
      'End Date': '2026-03-12',
      'End Time': '16:30',
      'All Day': 'No',
      Location: 'Zoom / Studio 2',
      Description: 'Hands-on component audit and token migration session.',
      Categories: 'Design',
    },
    {
      Title: 'Company Spring Summit',
      'Start Date': '2026-03-20',
      'Start Time': '',
      'End Date': '2026-03-21',
      'End Time': '',
      'All Day': 'Yes',
      Location: 'Austin Convention Center',
      Description: 'Annual all-hands keynote and team breakout sessions.',
      Categories: 'Company',
    },
  ],
};

export const SAMPLE_ICS_TEXT = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Techolyze//Calendar Suite Sample//EN',
  'CALSCALE:GREGORIAN',
  'X-WR-CALNAME:Team Sprint Schedule',
  'X-WR-TIMEZONE:America/New_York',
  'BEGIN:VTIMEZONE',
  'TZID:America/New_York',
  'BEGIN:STANDARD',
  'DTSTART:19701101T020000',
  'TZOFFSETFROM:-0400',
  'TZOFFSETTO:-0500',
  'TZNAME:EST',
  'END:STANDARD',
  'END:VTIMEZONE',
  'BEGIN:VEVENT',
  'UID:sprint-kickoff-2026@techolyze.com',
  'DTSTAMP:20260301T120000Z',
  'DTSTART;TZID=America/New_York:20260316T093000',
  'DTEND;TZID=America/New_York:20260316T103000',
  'SUMMARY:Sprint 14 Planning & Triage',
  'LOCATION:Engineering War Room',
  'DESCRIPTION:Prioritize backlog items\\, assign story points\\, and confirm release dates.\\nAgenda attached in Confluence.',
  'STATUS:CONFIRMED',
  'CATEGORIES:Engineering,Planning',
  'RRULE:FREQ=WEEKLY;COUNT=4',
  'ORGANIZER;CN="Alex Rivera":mailto:alex@techolyze.com',
  'ATTENDEE;CN="Priya Patel":mailto:priya@techolyze.com',
  'URL:https://techolyze.com/events/sprint-14',
  'BEGIN:VALARM',
  'ACTION:DISPLAY',
  'DESCRIPTION:Reminder',
  'SUMMARY:Alarm Notification',
  'TRIGGER:-PT15M',
  'END:VALARM',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'UID:launch-day-2026@techolyze.com',
  'DTSTAMP:20260301T120000Z',
  'DTSTART;VALUE=DATE:20260325',
  'DTEND;VALUE=DATE:20260326',
  'SUMMARY:v2.4 Production Release Day',
  'LOCATION:Remote / Global',
  'DESCRIPTION:All-day release window and monitoring shift.',
  'STATUS:CONFIRMED',
  'CATEGORIES:Release',
  'END:VEVENT',
  'END:VCALENDAR',
].join('\r\n');

export const SAMPLE_ICS_SECOND_TEXT = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Techolyze//Personal Calendar Sample//EN',
  'X-WR-CALNAME:Client Meetings & Deadlines',
  'BEGIN:VEVENT',
  'UID:sprint-kickoff-2026@techolyze.com',
  'DTSTAMP:20260301T120000Z',
  'DTSTART;TZID=America/New_York:20260316T093000',
  'DTEND;TZID=America/New_York:20260316T103000',
  'SUMMARY:Sprint 14 Planning & Triage',
  'LOCATION:Engineering War Room',
  'DESCRIPTION:Duplicate event present in both calendars for deduplication testing.',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'UID:client-demo-2026@techolyze.com',
  'DTSTAMP:20260302T090000Z',
  'DTSTART:20260318T150000Z',
  'DTEND:20260318T160000Z',
  'SUMMARY:Enterprise Client Live Demo',
  'LOCATION:Google Meet',
  'DESCRIPTION:Walk through reporting dashboard and calendar sync API.',
  'STATUS:CONFIRMED',
  'END:VEVENT',
  'END:VCALENDAR',
].join('\r\n');

export const SAMPLE_JSON_EVENTS = JSON.stringify(
  [
    {
      title: 'Architecture Review Board',
      start: '2026-04-06T10:00:00Z',
      end: '2026-04-06T11:30:00Z',
      location: 'Room 402 / Hybrid',
      description: 'Evaluate microservice caching strategy and database failover SLA.',
      categories: ['Architecture', 'Backend'],
      status: 'CONFIRMED',
    },
    {
      title: 'Quarterly Hackathon',
      start: '2026-04-15',
      end: '2026-04-17',
      allDay: true,
      location: 'HQ Main Hall',
      description: 'Two-day innovation sprint across product and platform squads.',
      categories: ['Culture'],
    },
  ],
  null,
  2
);

export const SAMPLE_GOOGLE_CAL_JSON = JSON.stringify(
  {
    kind: 'calendar#events',
    summary: 'Engineering Team Calendar',
    timeZone: 'America/New_York',
    items: [
      {
        id: 'gcal-evt-101',
        status: 'confirmed',
        summary: 'API Schema Freeze',
        description: 'Finalize OpenAPI v3 contracts for mobile release.',
        location: 'Slack Huddle #api',
        start: { dateTime: '2026-04-08T14:00:00Z', timeZone: 'UTC' },
        end: { dateTime: '2026-04-08T15:00:00Z', timeZone: 'UTC' },
        htmlLink: 'https://calendar.google.com/event?eid=sample101',
      },
      {
        id: 'gcal-evt-102',
        status: 'confirmed',
        summary: 'Spring Holiday (Office Closed)',
        start: { date: '2026-04-10' },
        end: { date: '2026-04-11' },
      },
    ],
  },
  null,
  2
);

export const SAMPLE_VCF_TEXT = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'UID:contact-001@techolyze.com',
  'FN:Elena Rostova',
  'N:Rostova;Elena;M.;Dr.;',
  'ORG:Northstar Analytics',
  'TITLE:VP of Data Engineering',
  'EMAIL;TYPE=INTERNET;TYPE=WORK:elena.rostova@northstar.example',
  'EMAIL;TYPE=INTERNET;TYPE=HOME:elena.personal@example.com',
  'TEL;TYPE=CELL:+1-415-555-0192',
  'TEL;TYPE=WORK:+1-415-555-0140',
  'ADR;TYPE=WORK:;;548 Market St Suite 400;San Francisco;CA;94104;USA',
  'URL:https://northstar.example',
  'BDAY:1989-07-14',
  'CATEGORIES:Engineering,Leadership',
  'NOTE:Met at Data Summit 2026\\nInterested in calendar sync automation.',
  'END:VCARD',
  'BEGIN:VCARD',
  'VERSION:2.1',
  'N:Lefèvre;Marc;;;',
  'FN;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:Marc Lef=C3=A8vre',
  'ORG:Atelier Lumière',
  'TITLE:Product Designer',
  'TEL;CELL;VOICE:+33-6-12-34-56-78',
  'EMAIL;PREF;INTERNET:marc@atelier.example',
  'ADR;HOME:;;14 Rue de Rivoli;Paris;;75004;France',
  'END:VCARD',
].join('\r\n');

export const SAMPLE_CONTACTS_CSV = `First Name,Last Name,Email,Mobile Phone,Work Phone,Company,Job Title,City,Country,Website,Notes
Elena,Rostova,elena.rostova@northstar.example,+1-415-555-0192,+1-415-555-0140,Northstar Analytics,VP of Data Engineering,San Francisco,USA,https://northstar.example,Met at Data Summit 2026
Marcus,Vance,marcus.vance@acme.example,+1-212-555-0188,,Acme Cloud Corp,Solutions Architect,New York,USA,https://acme.example,Key enterprise contact
Priya,Nair,priya.nair@helix.example,+44-7700-900123,,Helix Labs,Product Lead,London,UK,,Prefers morning calls`;

// ---------------------------------------------------------------------------
// Generic Utilities
// ---------------------------------------------------------------------------

function pad2(n) {
  return String(n).padStart(2, '0');
}

function pad4(n) {
  return String(n).padStart(4, '0');
}

function stripBom(text) {
  return String(text || '').replace(/^\uFEFF/, '');
}

// ---------------------------------------------------------------------------
// RFC 4180 CSV Parser & Serializer
// ---------------------------------------------------------------------------

/**
 * Detect the dominant delimiter on the first non-empty line outside quotes.
 * @param {string} text
 * @returns {string}
 */
export function detectCsvDelimiter(text) {
  const clean = stripBom(text);
  const candidates = [',', ';', '\t'];
  const counts = { ',': 0, ';': 0, '\t': 0 };
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (ch === '"') {
      if (inQuotes && clean[i + 1] === '"') {
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (!inQuotes && (ch === '\n' || ch === '\r')) {
      if (counts[','] + counts[';'] + counts['\t'] > 0) {
        break;
      }
      continue;
    }
    if (!inQuotes && Object.prototype.hasOwnProperty.call(counts, ch)) {
      counts[ch] += 1;
    }
  }

  let best = ',';
  let bestCount = -1;
  for (const delim of candidates) {
    if (counts[delim] > bestCount) {
      bestCount = counts[delim];
      best = delim;
    }
  }
  return bestCount > 0 ? best : ',';
}

/**
 * Parse RFC 4180 CSV/TSV/semicolon-separated text into headers and object rows.
 * @param {string} text
 * @param {{ delimiter?: string }} options
 */
export function parseCsv(text, { delimiter = 'auto' } = {}) {
  const clean = stripBom(text);
  if (!clean.trim()) {
    throw new Error('CSV input is empty.');
  }

  const activeDelimiter = delimiter === 'auto' ? detectCsvDelimiter(clean) : delimiter;
  const rawRows = [];
  let currentRow = [];
  let currentCell = '';
  let inQuotes = false;
  const warnings = [];

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];

    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          currentCell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        currentCell += ch;
      }
      continue;
    }

    if (ch === '"') {
      if (currentCell.length === 0) {
        inQuotes = true;
      } else {
        currentCell += ch;
      }
    } else if (ch === activeDelimiter) {
      currentRow.push(currentCell);
      currentCell = '';
    } else if (ch === '\r') {
      if (clean[i + 1] === '\n') {
        i += 1;
      }
      currentRow.push(currentCell);
      rawRows.push(currentRow);
      currentRow = [];
      currentCell = '';
    } else if (ch === '\n') {
      currentRow.push(currentCell);
      rawRows.push(currentRow);
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += ch;
    }
  }

  if (inQuotes) {
    warnings.push('Unclosed quote detected at end of CSV file; trailing field was recovered automatically.');
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell);
    rawRows.push(currentRow);
  }

  const nonEmptyRows = rawRows.filter((row) => row.some((cell) => String(cell).trim() !== ''));
  if (!nonEmptyRows.length) {
    throw new Error('No CSV headers or rows found.');
  }

  const rawHeaders = nonEmptyRows[0];
  const seenCounts = new Map();
  const headers = rawHeaders.map((header, idx) => {
    const base = String(header || '').trim() || `Column ${idx + 1}`;
    const count = (seenCounts.get(base) || 0) + 1;
    seenCounts.set(base, count);
    if (count > 1) {
      const deduped = `${base} (${count})`;
      warnings.push(`Duplicate header "${base}" renamed to "${deduped}".`);
      return deduped;
    }
    return base;
  });

  if (nonEmptyRows.length < 2) {
    throw new Error('CSV contains headers but no data rows.');
  }

  const rows = nonEmptyRows.slice(1).map((cells) => {
    const obj = {};
    headers.forEach((header, idx) => {
      obj[header] = cells[idx] !== undefined ? String(cells[idx]) : '';
    });
    return obj;
  });

  return {
    headers,
    rows,
    delimiter: activeDelimiter,
    warnings,
  };
}

/**
 * Serialize headers and keyed row objects into RFC 4180 CSV text.
 * @param {string[]} headers
 * @param {Array<Record<string, unknown>>} rows
 * @param {{ delimiter?: string, includeBom?: boolean }} options
 */
export function serializeCsv(headers, rows, { delimiter = ',', includeBom = true } = {}) {
  const escapeCell = (value) => {
    const str = value === undefined || value === null ? '' : String(value);
    const needsQuotes =
      str.includes(delimiter) || str.includes('"') || str.includes('\n') || str.includes('\r');
    if (!needsQuotes) return str;
    return `"${str.replace(/"/g, '""')}"`;
  };

  const lines = [headers.map(escapeCell).join(delimiter)];
  for (const row of rows) {
    lines.push(headers.map((h) => escapeCell(row[h] ?? '')).join(delimiter));
  }

  const body = lines.join('\r\n');
  return includeBom ? `\uFEFF${body}` : body;
}

// ---------------------------------------------------------------------------
// Date & Time Utilities
// ---------------------------------------------------------------------------

function parseTimeString(timeStr) {
  const trimmed = String(timeStr || '').trim();
  if (!trimmed) return null;

  const match = trimmed.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!match) return null;

  let hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const seconds = match[3] ? Number.parseInt(match[3], 10) : 0;
  const meridiem = match[4] ? match[4].toLowerCase() : '';

  if (meridiem === 'pm' && hours < 12) hours += 12;
  if (meridiem === 'am' && hours === 12) hours = 0;

  if (hours > 23 || minutes > 59 || seconds > 59) return null;
  return { hours, minutes, seconds };
}

/**
 * Parse flexible date inputs (ISO, US MM/DD/YYYY, Date objects, Excel serial numbers, plus optional timeValue).
 */
export function parseFlexibleDate(value, timeValue = '') {
  if (value === undefined || value === null || String(value).trim() === '') {
    throw new Error('Empty date value.');
  }

  let year;
  let month;
  let day;
  let hours = 0;
  let minutes = 0;
  let seconds = 0;
  let isDateOnly = true;

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new Error('Invalid Date object.');
    }
    year = value.getFullYear();
    month = value.getMonth() + 1;
    day = value.getDate();
    hours = value.getHours();
    minutes = value.getMinutes();
    seconds = value.getSeconds();
    isDateOnly = hours === 0 && minutes === 0 && seconds === 0;
  } else if (typeof value === 'number' && Number.isFinite(value) && value > 1 && value < 2958466) {
    // Excel serial date (epoch 1899-12-30)
    const utcMs = Date.UTC(1899, 11, 30) + Math.round(value * 86400000);
    const d = new Date(utcMs);
    year = d.getUTCFullYear();
    month = d.getUTCMonth() + 1;
    day = d.getUTCDate();
    hours = d.getUTCHours();
    minutes = d.getUTCMinutes();
    seconds = d.getUTCSeconds();
    isDateOnly = Math.abs(value - Math.floor(value)) < 1e-6;
  } else {
    const str = String(value).trim();

    // Pure ISO date: YYYY-MM-DD
    const isoDateOnly = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    // ISO date + time without explicit Z/offset: YYYY-MM-DD[T ]HH:mm(:ss)?
    const isoLocalDateTime = str.match(
      /^(\d{4})-(\d{1,2})-(\d{1,2})[T\s](\d{1,2}):(\d{2})(?::(\d{2}))?$/
    );
    // US numeric date: MM/DD/YYYY [HH:mm[:ss] [AM/PM]]
    const usDate = str.match(
      /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[ap]m)?))?$/i
    );

    if (isoDateOnly) {
      year = Number.parseInt(isoDateOnly[1], 10);
      month = Number.parseInt(isoDateOnly[2], 10);
      day = Number.parseInt(isoDateOnly[3], 10);
      isDateOnly = true;
    } else if (isoLocalDateTime) {
      year = Number.parseInt(isoLocalDateTime[1], 10);
      month = Number.parseInt(isoLocalDateTime[2], 10);
      day = Number.parseInt(isoLocalDateTime[3], 10);
      hours = Number.parseInt(isoLocalDateTime[4], 10);
      minutes = Number.parseInt(isoLocalDateTime[5], 10);
      seconds = isoLocalDateTime[6] ? Number.parseInt(isoLocalDateTime[6], 10) : 0;
      isDateOnly = false;
    } else if (usDate) {
      month = Number.parseInt(usDate[1], 10);
      day = Number.parseInt(usDate[2], 10);
      year = Number.parseInt(usDate[3], 10);
      if (usDate[4]) {
        const t = parseTimeString(usDate[4]);
        if (t) {
          hours = t.hours;
          minutes = t.minutes;
          seconds = t.seconds;
          isDateOnly = false;
        }
      }
    } else {
      // Fallback to native Date parser (handles RFC2822, ISO with Z or +HH:MM offsets, "Mar 10, 2026 9:30 AM")
      const parsed = new Date(str);
      if (Number.isNaN(parsed.getTime())) {
        throw new Error(`Invalid date value: "${value}"`);
      }
      if (/Z$|[+-]\d{2}:?\d{2}$/i.test(str)) {
        year = parsed.getUTCFullYear();
        month = parsed.getUTCMonth() + 1;
        day = parsed.getUTCDate();
        hours = parsed.getUTCHours();
        minutes = parsed.getUTCMinutes();
        seconds = parsed.getUTCSeconds();
        isDateOnly = false;
      } else {
        year = parsed.getFullYear();
        month = parsed.getMonth() + 1;
        day = parsed.getDate();
        hours = parsed.getHours();
        minutes = parsed.getMinutes();
        seconds = parsed.getSeconds();
        isDateOnly = !/:\d{2}/.test(str);
      }
    }
  }

  // Merge separate time column if provided
  if (timeValue !== undefined && timeValue !== null && String(timeValue).trim() !== '') {
    let timeParsed = null;
    if (timeValue instanceof Date && !Number.isNaN(timeValue.getTime())) {
      timeParsed = {
        hours: timeValue.getHours(),
        minutes: timeValue.getMinutes(),
        seconds: timeValue.getSeconds(),
      };
    } else if (typeof timeValue === 'number' && Number.isFinite(timeValue) && timeValue >= 0 && timeValue < 1) {
      const totalSeconds = Math.round(timeValue * 86400);
      timeParsed = {
        hours: Math.floor(totalSeconds / 3600) % 24,
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
      };
    } else {
      timeParsed = parseTimeString(String(timeValue));
    }

    if (timeParsed) {
      hours = timeParsed.hours;
      minutes = timeParsed.minutes;
      seconds = timeParsed.seconds;
      isDateOnly = false;
    }
  }

  const dateObj = new Date(Date.UTC(year, month - 1, day, hours, minutes, seconds));
  if (Number.isNaN(dateObj.getTime())) {
    throw new Error(`Invalid date components for "${value}"`);
  }

  return {
    year,
    month,
    day,
    hours,
    minutes,
    seconds,
    isDateOnly,
    dateObj,
  };
}

export function addDaysToYmd(year, month, day, days) {
  const d = new Date(Date.UTC(year, month - 1, day + days));
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hours: 0,
    minutes: 0,
    seconds: 0,
    isDateOnly: true,
    dateObj: d,
  };
}

export function addMinutesToParsedDate(parsed, deltaMinutes) {
  const d = new Date(parsed.dateObj.getTime() + deltaMinutes * 60000);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hours: d.getUTCHours(),
    minutes: d.getUTCMinutes(),
    seconds: d.getUTCSeconds(),
    isDateOnly: parsed.isDateOnly && deltaMinutes % 1440 === 0,
    dateObj: d,
  };
}

export function formatIcsDateValue(parsed, { allDay = false, timezone = 'UTC' } = {}) {
  const datePart = `${pad4(parsed.year)}${pad2(parsed.month)}${pad2(parsed.day)}`;
  if (allDay) {
    return datePart;
  }
  const timePart = `${pad2(parsed.hours)}${pad2(parsed.minutes)}${pad2(parsed.seconds)}`;
  if (timezone === 'UTC') {
    return `${datePart}T${timePart}Z`;
  }
  return `${datePart}T${timePart}`;
}

export function formatDateDisplay(dateStr, format = 'iso') {
  if (!dateStr) return '';
  const match = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return String(dateStr);
  const [, yyyy, mm, dd] = match;
  if (format === 'us') return `${mm}/${dd}/${yyyy}`;
  if (format === 'eu') return `${dd}/${mm}/${yyyy}`;
  return `${yyyy}-${mm}-${dd}`;
}

// ---------------------------------------------------------------------------
// RFC 5545 ICS Codec
// ---------------------------------------------------------------------------

/**
 * Unfold RFC 5545 folded lines (CRLF/LF followed by single space or tab).
 * @param {string} text
 * @returns {string[]}
 */
export function unfoldIcsLines(text) {
  const normalized = stripBom(text).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const unfolded = normalized.replace(/\n[ \t]/g, '');
  return unfolded.split('\n');
}

/**
 * Fold a single ICS line at 75 UTF-8 octets using CRLF + single space.
 * @param {string} line
 * @returns {string}
 */
export function foldIcsLine(line) {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) {
    return line;
  }

  const chunks = [];
  let current = '';
  let currentBytes = 0;
  let limit = 75;

  for (const char of line) {
    const charBytes = encoder.encode(char).length;
    if (currentBytes + charBytes > limit && current.length > 0) {
      chunks.push(current);
      current = ` ${char}`;
      currentBytes = 1 + charBytes;
      limit = 75;
    } else {
      current += char;
      currentBytes += charBytes;
    }
  }
  if (current) {
    chunks.push(current);
  }
  return chunks.join('\r\n');
}

export function escapeIcsText(value = '') {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function unescapeIcsText(value = '') {
  return String(value)
    .replace(/\\n/gi, '\n')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\');
}

/**
 * Split an ICS content line `NAME;PARAM="VAL:UE":VALUE` cleanly on the first colon outside quotes.
 * @param {string} line
 */
export function splitIcsPropertyLine(line) {
  let inQuotes = false;
  let colonIdx = -1;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ':' && !inQuotes) {
      colonIdx = i;
      break;
    }
  }

  if (colonIdx === -1) return null;

  const left = line.slice(0, colonIdx);
  const value = line.slice(colonIdx + 1);

  // Split left on ';' outside quotes
  const parts = [];
  let buf = '';
  inQuotes = false;
  for (let i = 0; i < left.length; i += 1) {
    const ch = left[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      buf += ch;
    } else if (ch === ';' && !inQuotes) {
      parts.push(buf);
      buf = '';
    } else {
      buf += ch;
    }
  }
  parts.push(buf);

  const name = String(parts[0] || '').trim().toUpperCase();
  const params = {};
  for (let i = 1; i < parts.length; i += 1) {
    const paramStr = parts[i];
    const eqIdx = paramStr.indexOf('=');
    if (eqIdx > 0) {
      const pName = paramStr.slice(0, eqIdx).trim().toUpperCase();
      let pVal = paramStr.slice(eqIdx + 1).trim();
      if (pVal.startsWith('"') && pVal.endsWith('"') && pVal.length >= 2) {
        pVal = pVal.slice(1, -1);
      }
      params[pName] = pVal;
    }
  }

  return { name, params, value };
}

/**
 * Parse an ICS DTSTART/DTEND property value + params into structured fields.
 */
export function parseIcsDateProp(rawValue, params = {}) {
  const val = String(rawValue || '').trim();
  const tzid = params.TZID || '';

  const dateOnlyMatch = val.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (dateOnlyMatch) {
    const [, y, m, d] = dateOnlyMatch;
    const date = `${y}-${m}-${d}`;
    return {
      iso: date,
      date,
      time: '',
      allDay: true,
      isUtc: false,
      tzid: tzid || '',
      timestampMs: Date.UTC(Number(y), Number(m) - 1, Number(d)),
    };
  }

  const dtMatch = val.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/i);
  if (dtMatch) {
    const [, y, m, d, hh, mm, ss, zFlag] = dtMatch;
    const date = `${y}-${m}-${d}`;
    const time = `${hh}:${mm}:${ss}`;
    const isUtc = Boolean(zFlag);
    const iso = `${date}T${time}${isUtc ? 'Z' : ''}`;
    return {
      iso,
      date,
      time: `${hh}:${mm}`,
      allDay: false,
      isUtc,
      tzid: isUtc ? 'UTC' : tzid || 'floating',
      timestampMs: Date.UTC(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm), Number(ss)),
    };
  }

  const fallback = new Date(val);
  if (!Number.isNaN(fallback.getTime())) {
    const iso = fallback.toISOString();
    return {
      iso,
      date: iso.slice(0, 10),
      time: iso.slice(11, 16),
      allDay: false,
      isUtc: true,
      tzid: tzid || 'UTC',
      timestampMs: fallback.getTime(),
    };
  }

  return {
    iso: val,
    date: val,
    time: '',
    allDay: false,
    isUtc: false,
    tzid: tzid || '',
    timestampMs: 0,
  };
}

function formatDurationLabel(startMs, endMs, allDay) {
  if (!startMs || !endMs || endMs < startMs) return '';
  const diffMinutes = Math.round((endMs - startMs) / 60000);
  if (allDay) {
    const days = Math.max(1, Math.round(diffMinutes / 1440));
    return days === 1 ? '1 day' : `${days} days`;
  }
  if (diffMinutes < 60) return `${diffMinutes}m`;
  const hours = Math.floor(diffMinutes / 60);
  const mins = diffMinutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}

function extractAddressFromMailto(value) {
  return String(value || '').replace(/^mailto:/i, '').trim();
}

/**
 * Parse an RFC 5545 .ics string into calendar metadata, preserved VTIMEZONE blocks, and structured VEVENTs.
 * @param {string} icsText
 */
export function parseIcs(icsText) {
  if (!icsText || !String(icsText).trim()) {
    throw new Error('ICS input is empty.');
  }

  const lines = unfoldIcsLines(icsText);
  const hasVcalendar = lines.some((l) => l.trim().toUpperCase() === 'BEGIN:VCALENDAR');
  if (!hasVcalendar && !lines.some((l) => l.trim().toUpperCase() === 'BEGIN:VEVENT')) {
    throw new Error('Invalid ICS file: missing BEGIN:VCALENDAR or BEGIN:VEVENT block.');
  }

  const calendarMeta = {
    calName: '',
    timezone: '',
    prodId: '',
    version: '2.0',
  };
  const vtimezones = [];
  const events = [];
  const warnings = [];

  let inTimezone = false;
  let currentTzLines = [];
  let currentTzId = '';

  let inEvent = false;
  let alarmDepth = 0;
  let currentEventLines = [];
  let currentEvent = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;
    const upper = trimmed.toUpperCase();

    if (upper === 'BEGIN:VTIMEZONE' && !inEvent) {
      inTimezone = true;
      currentTzLines = [trimmed];
      currentTzId = '';
      continue;
    }

    if (inTimezone) {
      currentTzLines.push(rawLine);
      const parsed = splitIcsPropertyLine(rawLine);
      if (parsed && parsed.name === 'TZID' && !currentTzId) {
        currentTzId = parsed.value.trim();
      }
      if (upper === 'END:VTIMEZONE') {
        vtimezones.push({
          tzid: currentTzId || `TZ-${vtimezones.length + 1}`,
          rawBlock: currentTzLines.join('\r\n'),
        });
        inTimezone = false;
        currentTzLines = [];
        currentTzId = '';
      }
      continue;
    }

    if (upper === 'BEGIN:VEVENT') {
      inEvent = true;
      alarmDepth = 0;
      currentEventLines = [trimmed];
      currentEvent = {
        uid: '',
        summary: '',
        start: '',
        startDate: '',
        startTime: '',
        end: '',
        endDate: '',
        endTime: '',
        allDay: false,
        timezone: '',
        duration: '',
        description: '',
        location: '',
        organizer: '',
        attendees: [],
        status: '',
        categories: [],
        rrule: '',
        url: '',
        created: '',
        lastModified: '',
        alarm: '',
        startTimestampMs: 0,
        endTimestampMs: 0,
        rawBlock: '',
      };
      continue;
    }

    if (inEvent) {
      currentEventLines.push(rawLine);

      if (upper === 'BEGIN:VALARM') {
        alarmDepth += 1;
        continue;
      }
      if (upper === 'END:VALARM') {
        alarmDepth = Math.max(0, alarmDepth - 1);
        continue;
      }

      if (upper === 'END:VEVENT') {
        if (!currentEvent.timezone && calendarMeta.timezone) {
          currentEvent.timezone = calendarMeta.timezone;
        }
        currentEvent.duration = formatDurationLabel(
          currentEvent.startTimestampMs,
          currentEvent.endTimestampMs,
          currentEvent.allDay
        );
        currentEvent.rawBlock = currentEventLines.map((l) => foldIcsLine(l)).join('\r\n');
        events.push(currentEvent);
        inEvent = false;
        currentEvent = null;
        currentEventLines = [];
        alarmDepth = 0;
        continue;
      }

      const prop = splitIcsPropertyLine(rawLine);
      if (!prop) continue;

      // Isolate VALARM properties so alarm SUMMARY/DESCRIPTION do not clobber parent VEVENT
      if (alarmDepth > 0) {
        if (prop.name === 'TRIGGER' && !currentEvent.alarm) {
          currentEvent.alarm = prop.value.trim();
        }
        continue;
      }

      switch (prop.name) {
        case 'UID':
          currentEvent.uid = prop.value.trim();
          break;
        case 'SUMMARY':
          currentEvent.summary = unescapeIcsText(prop.value);
          break;
        case 'DESCRIPTION':
          currentEvent.description = unescapeIcsText(prop.value);
          break;
        case 'LOCATION':
          currentEvent.location = unescapeIcsText(prop.value);
          break;
        case 'STATUS':
          currentEvent.status = prop.value.trim().toUpperCase();
          break;
        case 'RRULE':
          currentEvent.rrule = prop.value.trim();
          break;
        case 'URL':
          currentEvent.url = prop.value.trim();
          break;
        case 'CREATED':
          currentEvent.created = prop.value.trim();
          break;
        case 'LAST-MODIFIED':
          currentEvent.lastModified = prop.value.trim();
          break;
        case 'CATEGORIES': {
          const cats = prop.value
            .split(/(?<!\\),/)
            .map((c) => unescapeIcsText(c).trim())
            .filter(Boolean);
          currentEvent.categories.push(...cats);
          break;
        }
        case 'ORGANIZER': {
          const email = extractAddressFromMailto(prop.value);
          currentEvent.organizer = prop.params.CN ? `${prop.params.CN} <${email}>` : email;
          break;
        }
        case 'ATTENDEE': {
          const email = extractAddressFromMailto(prop.value);
          currentEvent.attendees.push(prop.params.CN ? `${prop.params.CN} <${email}>` : email);
          break;
        }
        case 'DTSTART': {
          const dt = parseIcsDateProp(prop.value, prop.params);
          currentEvent.start = dt.iso;
          currentEvent.startDate = dt.date;
          currentEvent.startTime = dt.time;
          currentEvent.allDay = dt.allDay || prop.params.VALUE === 'DATE';
          currentEvent.timezone = dt.tzid || currentEvent.timezone;
          currentEvent.startTimestampMs = dt.timestampMs;
          break;
        }
        case 'DTEND': {
          const dt = parseIcsDateProp(prop.value, prop.params);
          currentEvent.end = dt.iso;
          currentEvent.endDate = dt.date;
          currentEvent.endTime = dt.time;
          currentEvent.endTimestampMs = dt.timestampMs;
          if (!currentEvent.timezone && dt.tzid) {
            currentEvent.timezone = dt.tzid;
          }
          break;
        }
        default:
          break;
      }
      continue;
    }

    // Calendar-level metadata
    const calProp = splitIcsPropertyLine(rawLine);
    if (!calProp) continue;
    if (calProp.name === 'X-WR-CALNAME') calendarMeta.calName = unescapeIcsText(calProp.value);
    if (calProp.name === 'X-WR-TIMEZONE') calendarMeta.timezone = calProp.value.trim();
    if (calProp.name === 'PRODID') calendarMeta.prodId = calProp.value.trim();
    if (calProp.name === 'VERSION') calendarMeta.version = calProp.value.trim();
  }

  if (inEvent) {
    warnings.push('An unclosed VEVENT block was detected at the end of the file.');
  }

  if (!events.length) {
    throw new Error('No VEVENT blocks found in the ICS file.');
  }

  return {
    calendarMeta,
    vtimezones,
    events,
    warnings,
  };
}

/**
 * Convert parsed ICS events into flat tabular headers + rows for CSV/Excel export.
 */
export function eventsToFlatRows(events, { dateFormat = 'iso', columns } = {}) {
  const allHeaders = ICS_EXPORT_COLUMNS.map((c) => c.key);
  const activeHeaders =
    Array.isArray(columns) && columns.length > 0
      ? allHeaders.filter((h) => columns.includes(h))
      : allHeaders;

  const rows = events.map((ev) => {
    const fullMap = {
      Title: ev.summary || '(Untitled Event)',
      'Start Date': formatDateDisplay(ev.startDate, dateFormat),
      'Start Time': ev.allDay ? '' : ev.startTime || '',
      'End Date': formatDateDisplay(ev.endDate || ev.startDate, dateFormat),
      'End Time': ev.allDay ? '' : ev.endTime || '',
      'All Day': ev.allDay ? 'Yes' : 'No',
      Timezone: ev.timezone || (ev.allDay ? 'All-Day' : 'UTC'),
      Duration: ev.duration || '',
      Location: ev.location || '',
      Description: ev.description || '',
      Status: ev.status || '',
      Categories: Array.isArray(ev.categories) ? ev.categories.join(', ') : ev.categories || '',
      'Recurrence (RRULE)': ev.rrule || '',
      Organizer: ev.organizer || '',
      Attendees: Array.isArray(ev.attendees) ? ev.attendees.join('; ') : ev.attendees || '',
      URL: ev.url || '',
      UID: ev.uid || '',
    };

    const out = {};
    for (const key of activeHeaders) {
      out[key] = fullMap[key] ?? '';
    }
    return out;
  });

  return {
    headers: activeHeaders,
    rows,
  };
}

function isTruthyAllDay(value) {
  if (typeof value === 'boolean') return value;
  const s = String(value || '').trim().toLowerCase();
  return s === 'yes' || s === 'true' || s === '1' || s === 'all day' || s === 'all-day';
}

/**
 * Generate an RFC 5545 .ics string from normalized event objects.
 */
export function eventsToIcs(
  events,
  {
    calName = 'Techolyze Calendar',
    prodId = '-//Techolyze//Calendar Suite//EN',
    timezone = 'UTC',
    defaultDurationMinutes = 60,
    vtimezones = [],
  } = {}
) {
  if (!Array.isArray(events) || events.length === 0) {
    throw new Error('No events available to convert to ICS.');
  }

  const nowStamp = formatIcsDateValue(parseFlexibleDate(new Date()), {
    allDay: false,
    timezone: 'UTC',
  });

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:${prodId}`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  if (calName && calName.trim()) {
    lines.push(foldIcsLine(`X-WR-CALNAME:${escapeIcsText(calName.trim())}`));
  }
  if (timezone && timezone !== 'UTC' && timezone !== 'floating') {
    lines.push(foldIcsLine(`X-WR-TIMEZONE:${timezone}`));
  }

  for (const tz of vtimezones) {
    if (tz?.rawBlock) {
      lines.push(tz.rawBlock);
    }
  }

  let eventCount = 0;
  let skippedCount = 0;
  const warnings = [];
  const stampBase = Date.now();

  events.forEach((ev, idx) => {
    const rawStart = ev.start ?? ev.startDate ?? ev.dtstart ?? '';
    if (rawStart === undefined || rawStart === null || String(rawStart).trim() === '') {
      skippedCount += 1;
      warnings.push(`Row ${idx + 1} skipped: missing start date.`);
      return;
    }

    let parsedStart;
    try {
      parsedStart = parseFlexibleDate(rawStart, ev.startTime || '');
    } catch (err) {
      skippedCount += 1;
      warnings.push(`Row ${idx + 1} skipped: ${err.message}`);
      return;
    }

    const explicitAllDay = isTruthyAllDay(ev.allDay);
    const hasEndValue =
      ev.end !== undefined && ev.end !== null && String(ev.end).trim() !== '' ||
      ev.endDate !== undefined && ev.endDate !== null && String(ev.endDate).trim() !== '' ||
      ev.endTime !== undefined && ev.endTime !== null && String(ev.endTime).trim() !== '';

    const rawEnd =
      ev.end !== undefined && ev.end !== null && String(ev.end).trim() !== ''
        ? ev.end
        : ev.endDate !== undefined && ev.endDate !== null && String(ev.endDate).trim() !== ''
          ? ev.endDate
          : '';

    let parsedEnd = null;
    if (hasEndValue) {
      const endDateBase = rawEnd || rawStart;
      try {
        parsedEnd = parseFlexibleDate(endDateBase, ev.endTime || '');
      } catch {
        warnings.push(`Row ${idx + 1}: invalid end date "${endDateBase}", using default duration.`);
      }
    }

    const allDay =
      explicitAllDay ||
      (parsedStart.isDateOnly && !String(ev.startTime || '').trim() && (!parsedEnd || parsedEnd.isDateOnly));

    const eventTz = ev.timezone && ev.timezone !== 'All-Day' ? ev.timezone : timezone;

    if (allDay) {
      if (!parsedEnd) {
        parsedEnd = addDaysToYmd(parsedStart.year, parsedStart.month, parsedStart.day, 1);
      } else if (parsedEnd.dateObj.getTime() <= parsedStart.dateObj.getTime()) {
        // RFC 5545 requires exclusive DTEND for VALUE=DATE
        parsedEnd = addDaysToYmd(parsedStart.year, parsedStart.month, parsedStart.day, 1);
      } else if (parsedEnd.isDateOnly && !ev._exclusiveEnd) {
        // When users specify Start 2026-03-20 and End 2026-03-21 inclusive, add 1 day if equal or if CSV/Excel style
        // Keep exact if already > start by 1+ days only if caller didn't want exclusive; if equal we already bumped above.
      }
    } else if (!parsedEnd || parsedEnd.dateObj.getTime() < parsedStart.dateObj.getTime()) {
      parsedEnd = addMinutesToParsedDate(parsedStart, defaultDurationMinutes);
    }

    const dtStartVal = formatIcsDateValue(parsedStart, { allDay, timezone: eventTz });
    const dtEndVal = formatIcsDateValue(parsedEnd, { allDay, timezone: eventTz });

    const useTzParam = !allDay && eventTz && eventTz !== 'UTC' && eventTz !== 'floating';
    const dtStartProp = allDay
      ? `DTSTART;VALUE=DATE:${dtStartVal}`
      : useTzParam
        ? `DTSTART;TZID=${eventTz}:${dtStartVal}`
        : `DTSTART:${dtStartVal}`;
    const dtEndProp = allDay
      ? `DTEND;VALUE=DATE:${dtEndVal}`
      : useTzParam
        ? `DTEND;TZID=${eventTz}:${dtEndVal}`
        : `DTEND:${dtEndVal}`;

    const summaryText = String(ev.summary || ev.title || `Event ${idx + 1}`).trim();
    const uid = String(ev.uid || `cal-${stampBase}-${idx}@techolyze.com`).trim();

    const eventLines = [
      'BEGIN:VEVENT',
      foldIcsLine(`UID:${uid}`),
      `DTSTAMP:${nowStamp}`,
      foldIcsLine(dtStartProp),
      foldIcsLine(dtEndProp),
      foldIcsLine(`SUMMARY:${escapeIcsText(summaryText)}`),
    ];

    if (ev.description && String(ev.description).trim()) {
      eventLines.push(foldIcsLine(`DESCRIPTION:${escapeIcsText(String(ev.description).trim())}`));
    }
    if (ev.location && String(ev.location).trim()) {
      eventLines.push(foldIcsLine(`LOCATION:${escapeIcsText(String(ev.location).trim())}`));
    }
    if (ev.status && String(ev.status).trim()) {
      eventLines.push(`STATUS:${String(ev.status).trim().toUpperCase()}`);
    }
    if (ev.categories) {
      const catList = Array.isArray(ev.categories)
        ? ev.categories
        : String(ev.categories)
            .split(',')
            .map((c) => c.trim())
            .filter(Boolean);
      if (catList.length) {
        eventLines.push(foldIcsLine(`CATEGORIES:${catList.map((c) => escapeIcsText(c)).join(',')}`));
      }
    }
    if (ev.rrule && String(ev.rrule).trim()) {
      eventLines.push(foldIcsLine(`RRULE:${String(ev.rrule).trim().replace(/^RRULE:/i, '')}`));
    }
    if (ev.url && String(ev.url).trim()) {
      eventLines.push(foldIcsLine(`URL:${String(ev.url).trim()}`));
    }
    if (ev.organizer && String(ev.organizer).trim()) {
      const org = String(ev.organizer).trim();
      eventLines.push(
        foldIcsLine(org.startsWith('mailto:') ? `ORGANIZER:${org}` : `ORGANIZER:mailto:${org}`)
      );
    }
    if (Array.isArray(ev.attendees)) {
      for (const att of ev.attendees) {
        const cleanAtt = String(att).trim();
        if (!cleanAtt) continue;
        eventLines.push(
          foldIcsLine(cleanAtt.startsWith('mailto:') ? `ATTENDEE:${cleanAtt}` : `ATTENDEE:mailto:${cleanAtt}`)
        );
      }
    }

    eventLines.push('END:VEVENT');
    lines.push(...eventLines);
    eventCount += 1;
  });

  if (eventCount === 0) {
    throw new Error('No valid events could be generated. Check your date values and column mapping.');
  }

  lines.push('END:VCALENDAR');

  return {
    text: lines.join('\r\n'),
    eventCount,
    skippedCount,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// ICS <-> JSON (Standard, FullCalendar, Google Calendar, RFC 7265 jCal)
// ---------------------------------------------------------------------------

function stripEmptyFields(obj) {
  const out = {};
  for (const [key, val] of Object.entries(obj)) {
    if (val === '' || val === null || val === undefined) continue;
    if (Array.isArray(val) && val.length === 0) continue;
    out[key] = val;
  }
  return out;
}

/**
 * Convert ICS text into JSON (standard, events-array, fullcalendar, or RFC 7265 jCal).
 */
export function icsToJson(
  icsText,
  { format = 'standard', indent = 2, includeEmpty = false } = {}
) {
  const parsed = parseIcs(icsText);
  const recurringCount = parsed.events.filter((e) => Boolean(e.rrule)).length;
  const attendeeCount = parsed.events.reduce((sum, e) => sum + e.attendees.length, 0);

  let data;
  if (format === 'jcal') {
    const calProps = [['version', {}, 'text', parsed.calendarMeta.version || '2.0']];
    if (parsed.calendarMeta.prodId) {
      calProps.push(['prodid', {}, 'text', parsed.calendarMeta.prodId]);
    }
    if (parsed.calendarMeta.calName) {
      calProps.push(['x-wr-calname', {}, 'text', parsed.calendarMeta.calName]);
    }
    if (parsed.calendarMeta.timezone) {
      calProps.push(['x-wr-timezone', {}, 'text', parsed.calendarMeta.timezone]);
    }

    const components = parsed.events.map((ev) => {
      const props = [];
      if (ev.uid) props.push(['uid', {}, 'text', ev.uid]);
      if (ev.summary) props.push(['summary', {}, 'text', ev.summary]);
      if (ev.start) {
        const dtParams = ev.timezone && !ev.allDay && ev.timezone !== 'UTC' && ev.timezone !== 'floating'
          ? { tzid: ev.timezone }
          : {};
        props.push(['dtstart', dtParams, ev.allDay ? 'date' : 'date-time', ev.start]);
      }
      if (ev.end) {
        const dtParams = ev.timezone && !ev.allDay && ev.timezone !== 'UTC' && ev.timezone !== 'floating'
          ? { tzid: ev.timezone }
          : {};
        props.push(['dtend', dtParams, ev.allDay ? 'date' : 'date-time', ev.end]);
      }
      if (ev.location) props.push(['location', {}, 'text', ev.location]);
      if (ev.description) props.push(['description', {}, 'text', ev.description]);
      if (ev.status) props.push(['status', {}, 'text', ev.status]);
      if (ev.rrule) props.push(['rrule', {}, 'recur', ev.rrule]);
      if (ev.url) props.push(['url', {}, 'uri', ev.url]);
      if (ev.categories.length) props.push(['categories', {}, 'text', ...ev.categories]);
      return ['vevent', props, []];
    });

    data = ['vcalendar', calProps, components];
  } else if (format === 'fullcalendar') {
    data = parsed.events.map((ev) => {
      const item = {
        id: ev.uid || undefined,
        title: ev.summary || '(Untitled Event)',
        start: ev.start,
        end: ev.end || undefined,
        allDay: ev.allDay,
        url: ev.url || undefined,
        extendedProps: {
          location: ev.location || undefined,
          description: ev.description || undefined,
          status: ev.status || undefined,
          categories: ev.categories.length ? ev.categories : undefined,
          rrule: ev.rrule || undefined,
          organizer: ev.organizer || undefined,
          attendees: ev.attendees.length ? ev.attendees : undefined,
          timezone: ev.timezone || undefined,
        },
      };
      item.extendedProps = stripEmptyFields(item.extendedProps);
      return includeEmpty ? item : stripEmptyFields(item);
    });
  } else {
    const mappedEvents = parsed.events.map((ev) => {
      const base = {
        uid: ev.uid,
        title: ev.summary,
        start: ev.start,
        end: ev.end,
        allDay: ev.allDay,
        timezone: ev.timezone,
        duration: ev.duration,
        location: ev.location,
        description: ev.description,
        status: ev.status,
        categories: ev.categories,
        rrule: ev.rrule,
        organizer: ev.organizer,
        attendees: ev.attendees,
        url: ev.url,
      };
      return includeEmpty ? base : stripEmptyFields(base);
    });

    data =
      format === 'events-array'
        ? mappedEvents
        : {
            calendar: includeEmpty ? parsed.calendarMeta : stripEmptyFields(parsed.calendarMeta),
            eventCount: mappedEvents.length,
            events: mappedEvents,
          };
  }

  const space = indent === 0 ? undefined : indent;
  return {
    text: JSON.stringify(data, null, space),
    data,
    eventCount: parsed.events.length,
    recurringCount,
    attendeeCount,
    warnings: parsed.warnings,
  };
}

function normalizeJcalEvent(comp) {
  const props = Array.isArray(comp[1]) ? comp[1] : [];
  const ev = { attendees: [], categories: [] };
  for (const prop of props) {
    if (!Array.isArray(prop) || prop.length < 4) continue;
    const name = String(prop[0] || '').toLowerCase();
    const params = prop[1] || {};
    const val = prop[3];
    if (name === 'uid') ev.uid = String(val || '');
    if (name === 'summary') ev.summary = String(val || '');
    if (name === 'description') ev.description = String(val || '');
    if (name === 'location') ev.location = String(val || '');
    if (name === 'status') ev.status = String(val || '');
    if (name === 'rrule') ev.rrule = String(val || '');
    if (name === 'url') ev.url = String(val || '');
    if (name === 'dtstart') {
      ev.start = String(val || '');
      if (prop[2] === 'date') ev.allDay = true;
      if (params.tzid) ev.timezone = params.tzid;
    }
    if (name === 'dtend') {
      ev.end = String(val || '');
    }
    if (name === 'categories') {
      ev.categories.push(...prop.slice(3).map(String));
    }
    if (name === 'attendee') {
      ev.attendees.push(extractAddressFromMailto(val));
    }
    if (name === 'organizer') {
      ev.organizer = extractAddressFromMailto(val);
    }
  }
  return ev;
}

function normalizeGenericJsonEvent(item) {
  const ext = item.extendedProps && typeof item.extendedProps === 'object' ? item.extendedProps : {};

  // Handle Google Calendar API v3 shape (`start: { dateTime | date }`)
  const startRaw =
    item.start && typeof item.start === 'object'
      ? item.start.dateTime || item.start.date || ''
      : item.start ?? item.startDate ?? item.dtstart ?? item.start_date ?? '';

  const endRaw =
    item.end && typeof item.end === 'object'
      ? item.end.dateTime || item.end.date || ''
      : item.end ?? item.endDate ?? item.dtend ?? item.end_date ?? '';

  const isGcalAllDay = Boolean(item.start && typeof item.start === 'object' && item.start.date && !item.start.dateTime);
  const tz =
    (item.start && typeof item.start === 'object' && item.start.timeZone) ||
    item.timezone ||
    ext.timezone ||
    '';

  const attendees = Array.isArray(item.attendees)
    ? item.attendees.map((a) => (typeof a === 'string' ? a : a?.email || a?.displayName || '')).filter(Boolean)
    : Array.isArray(ext.attendees)
      ? ext.attendees
      : [];

  return {
    uid: item.uid || item.id || '',
    summary: item.summary || item.title || item.name || item.subject || '',
    start: startRaw,
    startTime: item.startTime || item.start_time || '',
    end: endRaw,
    endTime: item.endTime || item.end_time || '',
    allDay: item.allDay ?? item.all_day ?? isGcalAllDay,
    timezone: tz,
    location: item.location ?? ext.location ?? '',
    description: item.description ?? ext.description ?? '',
    status: item.status ?? ext.status ?? '',
    categories: item.categories ?? ext.categories ?? '',
    rrule: item.rrule ?? ext.rrule ?? (Array.isArray(item.recurrence) ? item.recurrence[0] : ''),
    url: item.url || item.htmlLink || '',
    organizer:
      typeof item.organizer === 'object'
        ? item.organizer?.email || ''
        : item.organizer ?? ext.organizer ?? '',
    attendees,
    _exclusiveEnd: isGcalAllDay,
  };
}

/**
 * Convert JSON (Standard Array, Wrapped Object, FullCalendar, Google Calendar API, or RFC 7265 jCal) to ICS.
 */
export function jsonToIcs(
  jsonText,
  { calName = 'JSON Calendar', timezone = 'UTC', defaultDurationMinutes = 60 } = {}
) {
  if (!jsonText || !String(jsonText).trim()) {
    throw new Error('JSON input is empty.');
  }

  let parsed;
  try {
    parsed = JSON.parse(stripBom(jsonText));
  } catch (err) {
    throw new Error(`Invalid JSON syntax: ${err.message}`);
  }

  let detectedFormat = 'Standard Event Array';
  let rawEvents = [];
  let effectiveCalName = calName;

  if (Array.isArray(parsed) && parsed[0] === 'vcalendar') {
    detectedFormat = 'RFC 7265 jCal';
    const calProps = Array.isArray(parsed[1]) ? parsed[1] : [];
    for (const p of calProps) {
      if (Array.isArray(p) && p[0] === 'x-wr-calname' && p[3] && calName === 'JSON Calendar') {
        effectiveCalName = String(p[3]);
      }
    }
    const components = Array.isArray(parsed[2]) ? parsed[2] : [];
    rawEvents = components.filter((c) => Array.isArray(c) && c[0] === 'vevent').map(normalizeJcalEvent);
  } else if (parsed && typeof parsed === 'object' && Array.isArray(parsed.items)) {
    detectedFormat = 'Google Calendar API JSON';
    if (parsed.summary && calName === 'JSON Calendar') {
      effectiveCalName = String(parsed.summary);
    }
    rawEvents = parsed.items.map(normalizeGenericJsonEvent);
  } else if (parsed && typeof parsed === 'object' && (Array.isArray(parsed.events) || Array.isArray(parsed.data))) {
    const arr = Array.isArray(parsed.events) ? parsed.events : parsed.data;
    detectedFormat = parsed.calendar ? 'Standard Calendar JSON' : 'Wrapped Events JSON';
    if (parsed.calendar?.calName && calName === 'JSON Calendar') {
      effectiveCalName = String(parsed.calendar.calName);
    }
    rawEvents = arr.map(normalizeGenericJsonEvent);
  } else if (Array.isArray(parsed)) {
    const hasExtended = parsed.some((item) => item && typeof item === 'object' && 'extendedProps' in item);
    detectedFormat = hasExtended ? 'FullCalendar JSON' : 'JSON Events Array';
    rawEvents = parsed.map(normalizeGenericJsonEvent);
  } else if (parsed && typeof parsed === 'object' && (parsed.start || parsed.startDate || parsed.dtstart)) {
    detectedFormat = 'Single Event Object';
    rawEvents = [normalizeGenericJsonEvent(parsed)];
  } else {
    throw new Error(
      'Unrecognized JSON structure. Expected an array of event objects, { events: [...] }, Google Calendar { items: [...] }, or RFC 7265 jCal.'
    );
  }

  if (!rawEvents.length) {
    throw new Error('No event items found inside the JSON payload.');
  }

  const icsResult = eventsToIcs(rawEvents, {
    calName: effectiveCalName,
    prodId: '-//Techolyze//JSON to ICS Converter//EN',
    timezone,
    defaultDurationMinutes,
  });

  const reparsed = parseIcs(icsResult.text);

  return {
    text: icsResult.text,
    events: reparsed.events,
    eventCount: icsResult.eventCount,
    skippedCount: icsResult.skippedCount,
    detectedFormat,
    warnings: icsResult.warnings,
  };
}

// ---------------------------------------------------------------------------
// ICS Merger
// ---------------------------------------------------------------------------

/**
 * Merge multiple .ics calendar files locally with optional UID/Title+Start deduplication,
 * VTIMEZONE preservation, date-range filtering, and chronological sorting.
 * @param {Array<{ name: string, content: string }>} filesList
 */
export function mergeIcsFiles(
  filesList,
  {
    calName = 'Merged Calendar',
    deduplicateBy = 'uid',
    sortByStart = true,
    preserveTimezones = true,
    dateFilterStart = '',
    dateFilterEnd = '',
  } = {}
) {
  if (!Array.isArray(filesList) || filesList.length === 0) {
    throw new Error('Please upload at least one .ics file to merge.');
  }

  const seenTzids = new Set();
  const preservedTimezones = [];
  const collectedEvents = [];
  const perFileCounts = [];
  const warnings = [];
  let totalInputEvents = 0;

  for (const file of filesList) {
    const parsed = parseIcs(file.content);
    totalInputEvents += parsed.events.length;
    perFileCounts.push({ name: file.name, count: parsed.events.length });
    if (parsed.warnings.length) {
      warnings.push(...parsed.warnings.map((w) => `${file.name}: ${w}`));
    }

    if (preserveTimezones) {
      for (const tz of parsed.vtimezones) {
        if (!seenTzids.has(tz.tzid)) {
          seenTzids.add(tz.tzid);
          preservedTimezones.push(tz);
        }
      }
    }

    for (const ev of parsed.events) {
      collectedEvents.push({ ...ev, _sourceFile: file.name });
    }
  }

  // Optional date range filter (compare YYYY-MM-DD strings)
  let filteredEvents = collectedEvents;
  let filteredOutCount = 0;
  if (dateFilterStart || dateFilterEnd) {
    filteredEvents = collectedEvents.filter((ev) => {
      const d = ev.startDate || '';
      if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return true;
      if (dateFilterStart && d < dateFilterStart) return false;
      if (dateFilterEnd && d > dateFilterEnd) return false;
      return true;
    });
    filteredOutCount = collectedEvents.length - filteredEvents.length;
  }

  // Deduplication
  const seenKeys = new Set();
  const dedupedEvents = [];
  let duplicatesRemoved = 0;

  for (const ev of filteredEvents) {
    let key = '';
    if (deduplicateBy === 'uid') {
      key = ev.uid ? `uid:${ev.uid.toLowerCase()}` : '';
    } else if (deduplicateBy === 'summary-start') {
      key = `ss:${(ev.summary || '').trim().toLowerCase()}|${ev.start || ''}`;
    }

    if (key && seenKeys.has(key)) {
      duplicatesRemoved += 1;
      continue;
    }
    if (key) {
      seenKeys.add(key);
    }
    dedupedEvents.push(ev);
  }

  if (sortByStart) {
    dedupedEvents.sort((a, b) => (a.startTimestampMs || 0) - (b.startTimestampMs || 0));
  }

  if (!dedupedEvents.length) {
    throw new Error('No events remain after applying the selected filter and deduplication rules.');
  }

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Techolyze//ICS Merger//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  if (calName && calName.trim()) {
    lines.push(foldIcsLine(`X-WR-CALNAME:${escapeIcsText(calName.trim())}`));
  }

  for (const tz of preservedTimezones) {
    lines.push(tz.rawBlock);
  }

  for (const ev of dedupedEvents) {
    lines.push(ev.rawBlock);
  }

  lines.push('END:VCALENDAR');

  return {
    text: lines.join('\r\n'),
    events: dedupedEvents,
    totalInputEvents,
    mergedEventCount: dedupedEvents.length,
    duplicatesRemoved,
    filteredOutCount,
    timezoneCount: preservedTimezones.length,
    perFileCounts,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// RFC 2426 / 6350 vCard (.vcf) Codec
// ---------------------------------------------------------------------------

/**
 * Decode Quoted-Printable UTF-8 strings (common in vCard 2.1 exports).
 */
export function decodeQuotedPrintableUtf8(str) {
  const bytes = [];
  for (let i = 0; i < str.length; i += 1) {
    if (str[i] === '=' && /^[0-9A-Fa-f]{2}$/.test(str.slice(i + 1, i + 3))) {
      bytes.push(Number.parseInt(str.slice(i + 1, i + 3), 16));
      i += 2;
    } else {
      const encoded = new TextEncoder().encode(str[i]);
      for (const b of encoded) {
        bytes.push(b);
      }
    }
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(new Uint8Array(bytes));
}

function unfoldVcfLines(text) {
  // First join vCard 2.1 Quoted-Printable soft line breaks (`=\r\n` or `=\n`)
  const normalized = stripBom(text).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const qpJoined = normalized.replace(/=\n/g, '');
  // Then join standard RFC 2426/6350 folded lines (`\n ` or `\n\t`)
  return qpJoined.replace(/\n[ \t]/g, '').split('\n');
}

function unescapeVcfText(value = '') {
  return String(value)
    .replace(/\\n/gi, '\n')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\');
}

function escapeVcfText(value = '') {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function splitUnescapedSemicolons(value) {
  const parts = [];
  let current = '';
  for (let i = 0; i < value.length; i += 1) {
    if (value[i] === '\\' && i + 1 < value.length) {
      current += value[i] + value[i + 1];
      i += 1;
    } else if (value[i] === ';') {
      parts.push(unescapeVcfText(current));
      current = '';
    } else {
      current += value[i];
    }
  }
  parts.push(unescapeVcfText(current));
  return parts;
}

function parseVcfPropertyLine(line) {
  const parsed = splitIcsPropertyLine(line);
  if (!parsed) return null;

  // Strip vCard property group prefix (e.g., `item1.TEL` -> `TEL`)
  const cleanName = parsed.name.includes('.') ? parsed.name.split('.').pop() : parsed.name;

  // Collect bare vCard 2.1 parameter tokens like `TEL;CELL;VOICE:`
  const leftColon = line.indexOf(':');
  const left = leftColon > 0 ? line.slice(0, leftColon) : '';
  const tokens = left
    .split(';')
    .slice(1)
    .map((t) => t.trim().toUpperCase());

  const typeTokens = new Set();
  if (parsed.params.TYPE) {
    parsed.params.TYPE.split(',')
      .map((t) => t.trim().toUpperCase())
      .forEach((t) => typeTokens.add(t));
  }
  tokens.forEach((t) => {
    if (!t.includes('=')) {
      typeTokens.add(t);
    }
  });

  const isQuotedPrintable =
    String(parsed.params.ENCODING || '').toUpperCase() === 'QUOTED-PRINTABLE' ||
    tokens.includes('QUOTED-PRINTABLE');

  const decodedValue = isQuotedPrintable ? decodeQuotedPrintableUtf8(parsed.value) : parsed.value;

  return {
    name: cleanName,
    params: parsed.params,
    typeTokens,
    value: decodedValue,
  };
}

/**
 * Parse vCard (.vcf) text (versions 2.1, 3.0, and 4.0) into structured contact objects.
 */
export function parseVcf(vcfText) {
  if (!vcfText || !String(vcfText).trim()) {
    throw new Error('vCard input is empty.');
  }

  const lines = unfoldVcfLines(vcfText);
  const contacts = [];
  const versionCounts = {};
  const warnings = [];
  let current = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;
    const upper = trimmed.toUpperCase();

    if (upper === 'BEGIN:VCARD') {
      current = {
        fullName: '',
        firstName: '',
        lastName: '',
        middleName: '',
        prefix: '',
        suffix: '',
        email: '',
        email2: '',
        mobilePhone: '',
        workPhone: '',
        homePhone: '',
        otherPhone: '',
        organization: '',
        jobTitle: '',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        country: '',
        website: '',
        birthday: '',
        notes: '',
        categories: '',
        version: '3.0',
        uid: '',
      };
      continue;
    }

    if (upper === 'END:VCARD' && current) {
      if (!current.fullName) {
        current.fullName = [current.firstName, current.middleName, current.lastName]
          .filter(Boolean)
          .join(' ')
          .trim();
      }
      versionCounts[current.version] = (versionCounts[current.version] || 0) + 1;
      contacts.push(current);
      current = null;
      continue;
    }

    if (!current) continue;

    const prop = parseVcfPropertyLine(rawLine);
    if (!prop) continue;

    switch (prop.name) {
      case 'VERSION':
        current.version = prop.value.trim() || '3.0';
        break;
      case 'UID':
        current.uid = prop.value.trim();
        break;
      case 'FN':
        current.fullName = unescapeVcfText(prop.value).trim();
        break;
      case 'N': {
        const [last = '', first = '', middle = '', prefix = '', suffix = ''] =
          splitUnescapedSemicolons(prop.value);
        current.lastName = last.trim();
        current.firstName = first.trim();
        current.middleName = middle.trim();
        current.prefix = prefix.trim();
        current.suffix = suffix.trim();
        break;
      }
      case 'EMAIL': {
        const emailVal = unescapeVcfText(prop.value).trim();
        if (!emailVal) break;
        if (!current.email) current.email = emailVal;
        else if (!current.email2 && emailVal !== current.email) current.email2 = emailVal;
        break;
      }
      case 'TEL': {
        const phoneVal = unescapeVcfText(prop.value).replace(/^tel:/i, '').trim();
        if (!phoneVal) break;
        if (prop.typeTokens.has('CELL') || prop.typeTokens.has('MOBILE') || prop.typeTokens.has('IPHONE')) {
          if (!current.mobilePhone) current.mobilePhone = phoneVal;
          else if (!current.otherPhone) current.otherPhone = phoneVal;
        } else if (prop.typeTokens.has('WORK')) {
          if (!current.workPhone) current.workPhone = phoneVal;
          else if (!current.otherPhone) current.otherPhone = phoneVal;
        } else if (prop.typeTokens.has('HOME')) {
          if (!current.homePhone) current.homePhone = phoneVal;
          else if (!current.otherPhone) current.otherPhone = phoneVal;
        } else if (!current.mobilePhone) {
          current.mobilePhone = phoneVal;
        } else if (!current.otherPhone) {
          current.otherPhone = phoneVal;
        }
        break;
      }
      case 'ORG': {
        const parts = splitUnescapedSemicolons(prop.value).filter(Boolean);
        current.organization = parts.join(' - ').trim();
        break;
      }
      case 'TITLE':
        current.jobTitle = unescapeVcfText(prop.value).trim();
        break;
      case 'ADR': {
        // ADR format: PO Box; Extended; Street; City; Region/State; Postal Code; Country
        const parts = splitUnescapedSemicolons(prop.value);
        if (!current.street) current.street = [parts[2], parts[1]].filter(Boolean).join(', ').trim();
        if (!current.city) current.city = (parts[3] || '').trim();
        if (!current.state) current.state = (parts[4] || '').trim();
        if (!current.postalCode) current.postalCode = (parts[5] || '').trim();
        if (!current.country) current.country = (parts[6] || '').trim();
        break;
      }
      case 'URL':
        if (!current.website) current.website = unescapeVcfText(prop.value).trim();
        break;
      case 'BDAY':
        current.birthday = prop.value.trim();
        break;
      case 'NOTE':
        current.notes = unescapeVcfText(prop.value).trim();
        break;
      case 'CATEGORIES':
        current.categories = splitUnescapedSemicolons(prop.value).join(', ').trim();
        break;
      default:
        break;
    }
  }

  if (current) {
    warnings.push('An unclosed VCARD block was detected at the end of the file.');
  }

  if (!contacts.length) {
    throw new Error('No valid VCARD blocks found. Ensure the file contains BEGIN:VCARD / END:VCARD entries.');
  }

  return {
    contacts,
    versionCounts,
    warnings,
  };
}

/**
 * Convert parsed vCard contacts into tabular headers + rows for Standard, Google Contacts, or Outlook CSV.
 */
export function contactsToTabular(contacts, { preset = 'standard' } = {}) {
  if (preset === 'google') {
    const headers = [
      'Name',
      'Given Name',
      'Family Name',
      'Organization 1 - Name',
      'Organization 1 - Title',
      'E-mail 1 - Value',
      'E-mail 2 - Value',
      'Phone 1 - Type',
      'Phone 1 - Value',
      'Phone 2 - Type',
      'Phone 2 - Value',
      'Address 1 - Street',
      'Address 1 - City',
      'Address 1 - Region',
      'Address 1 - Postal Code',
      'Address 1 - Country',
      'Website 1 - Value',
      'Birthday',
      'Notes',
    ];
    const rows = contacts.map((c) => {
      const p1Val = c.mobilePhone || c.workPhone || c.homePhone || c.otherPhone || '';
      const p1Type = c.mobilePhone ? 'Mobile' : c.workPhone ? 'Work' : c.homePhone ? 'Home' : p1Val ? 'Other' : '';
      const p2Val = p1Val === c.mobilePhone ? c.workPhone || c.homePhone || c.otherPhone || '' : c.homePhone || c.otherPhone || '';
      const p2Type = p2Val ? (p2Val === c.workPhone ? 'Work' : p2Val === c.homePhone ? 'Home' : 'Other') : '';
      return {
        Name: c.fullName,
        'Given Name': c.firstName,
        'Family Name': c.lastName,
        'Organization 1 - Name': c.organization,
        'Organization 1 - Title': c.jobTitle,
        'E-mail 1 - Value': c.email,
        'E-mail 2 - Value': c.email2,
        'Phone 1 - Type': p1Type,
        'Phone 1 - Value': p1Val,
        'Phone 2 - Type': p2Type,
        'Phone 2 - Value': p2Val,
        'Address 1 - Street': c.street,
        'Address 1 - City': c.city,
        'Address 1 - Region': c.state,
        'Address 1 - Postal Code': c.postalCode,
        'Address 1 - Country': c.country,
        'Website 1 - Value': c.website,
        Birthday: c.birthday,
        Notes: c.notes,
      };
    });
    return { headers, rows };
  }

  if (preset === 'outlook') {
    const headers = [
      'First Name',
      'Last Name',
      'E-mail Address',
      'E-mail 2 Address',
      'Mobile Phone',
      'Business Phone',
      'Home Phone',
      'Company',
      'Job Title',
      'Business Street',
      'Business City',
      'Business State',
      'Business Postal Code',
      'Business Country/Region',
      'Web Page',
      'Birthday',
      'Notes',
    ];
    const rows = contacts.map((c) => ({
      'First Name': c.firstName || c.fullName,
      'Last Name': c.lastName,
      'E-mail Address': c.email,
      'E-mail 2 Address': c.email2,
      'Mobile Phone': c.mobilePhone,
      'Business Phone': c.workPhone,
      'Home Phone': c.homePhone,
      Company: c.organization,
      'Job Title': c.jobTitle,
      'Business Street': c.street,
      'Business City': c.city,
      'Business State': c.state,
      'Business Postal Code': c.postalCode,
      'Business Country/Region': c.country,
      'Web Page': c.website,
      Birthday: c.birthday,
      Notes: c.notes,
    }));
    return { headers, rows };
  }

  const headers = [
    'Full Name',
    'First Name',
    'Last Name',
    'Email',
    'Secondary Email',
    'Mobile Phone',
    'Work Phone',
    'Home Phone',
    'Other Phone',
    'Organization',
    'Job Title',
    'Street',
    'City',
    'State',
    'Postal Code',
    'Country',
    'Website',
    'Birthday',
    'Categories',
    'Notes',
  ];

  const rows = contacts.map((c) => ({
    'Full Name': c.fullName,
    'First Name': c.firstName,
    'Last Name': c.lastName,
    Email: c.email,
    'Secondary Email': c.email2,
    'Mobile Phone': c.mobilePhone,
    'Work Phone': c.workPhone,
    'Home Phone': c.homePhone,
    'Other Phone': c.otherPhone,
    Organization: c.organization,
    'Job Title': c.jobTitle,
    Street: c.street,
    City: c.city,
    State: c.state,
    'Postal Code': c.postalCode,
    Country: c.country,
    Website: c.website,
    Birthday: c.birthday,
    Categories: c.categories,
    Notes: c.notes,
  }));

  return { headers, rows };
}

/**
 * Generate a multi-contact vCard (.vcf) file (v3.0 or v4.0) from CSV/Excel rows and column mapping.
 */
export function rowsToVcf(rows, mapping, { version = '3.0' } = {}) {
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error('No contact rows to convert.');
  }

  const cards = [];
  const previewContacts = [];
  const warnings = [];
  let skippedCount = 0;
  const isV4 = version === '4.0';

  const get = (row, key) => {
    const col = mapping[key];
    return col ? String(row[col] ?? '').trim() : '';
  };

  rows.forEach((row, idx) => {
    let fullName = get(row, 'fullName');
    let firstName = get(row, 'firstName');
    let lastName = get(row, 'lastName');
    const email = get(row, 'email');
    const email2 = get(row, 'email2');
    const mobilePhone = get(row, 'mobilePhone');
    const workPhone = get(row, 'workPhone');
    const homePhone = get(row, 'homePhone');
    const organization = get(row, 'organization');
    const jobTitle = get(row, 'jobTitle');
    const street = get(row, 'street');
    const city = get(row, 'city');
    const state = get(row, 'state');
    const postalCode = get(row, 'postalCode');
    const country = get(row, 'country');
    const website = get(row, 'website');
    const birthday = get(row, 'birthday');
    const notes = get(row, 'notes');

    if (!fullName && (firstName || lastName)) {
      fullName = `${firstName} ${lastName}`.trim();
    }
    if (fullName && !firstName && !lastName) {
      const tokens = fullName.split(/\s+/);
      firstName = tokens[0] || '';
      lastName = tokens.length > 1 ? tokens.slice(1).join(' ') : '';
    }
    if (!fullName) {
      fullName = email || organization || mobilePhone || workPhone;
    }

    if (!fullName && !email && !mobilePhone && !workPhone && !homePhone) {
      skippedCount += 1;
      warnings.push(`Row ${idx + 1} skipped: no name, email, or phone number.`);
      return;
    }

    const lines = [
      'BEGIN:VCARD',
      `VERSION:${isV4 ? '4.0' : '3.0'}`,
      `UID:vcf-${Date.now()}-${idx}@techolyze.com`,
      `FN:${escapeVcfText(fullName)}`,
      `N:${escapeVcfText(lastName)};${escapeVcfText(firstName)};;;`,
    ];

    if (organization) lines.push(`ORG:${escapeVcfText(organization)}`);
    if (jobTitle) lines.push(`TITLE:${escapeVcfText(jobTitle)}`);

    if (email) {
      lines.push(isV4 ? `EMAIL;TYPE=work:${email}` : `EMAIL;TYPE=INTERNET,WORK:${email}`);
    }
    if (email2) {
      lines.push(isV4 ? `EMAIL;TYPE=home:${email2}` : `EMAIL;TYPE=INTERNET,HOME:${email2}`);
    }

    if (mobilePhone) {
      lines.push(isV4 ? `TEL;TYPE=cell;VALUE=uri:tel:${mobilePhone}` : `TEL;TYPE=CELL:${mobilePhone}`);
    }
    if (workPhone) {
      lines.push(isV4 ? `TEL;TYPE=work;VALUE=uri:tel:${workPhone}` : `TEL;TYPE=WORK,VOICE:${workPhone}`);
    }
    if (homePhone) {
      lines.push(isV4 ? `TEL;TYPE=home;VALUE=uri:tel:${homePhone}` : `TEL;TYPE=HOME,VOICE:${homePhone}`);
    }

    if (street || city || state || postalCode || country) {
      lines.push(
        `ADR;TYPE=WORK:;;${escapeVcfText(street)};${escapeVcfText(city)};${escapeVcfText(state)};${escapeVcfText(postalCode)};${escapeVcfText(country)}`
      );
    }

    if (website) lines.push(`URL:${website}`);
    if (birthday) lines.push(`BDAY:${birthday}`);
    if (notes) lines.push(`NOTE:${escapeVcfText(notes)}`);

    lines.push('END:VCARD');
    cards.push(lines.join('\r\n'));

    previewContacts.push({
      'Full Name': fullName,
      Email: email,
      'Mobile Phone': mobilePhone || workPhone || homePhone,
      Organization: organization,
      'Job Title': jobTitle,
    });
  });

  if (!cards.length) {
    throw new Error('No valid contacts generated. Check your column mapping.');
  }

  return {
    text: cards.join('\r\n'),
    contactCount: cards.length,
    skippedCount,
    previewContacts,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// Header Auto-Mappers
// ---------------------------------------------------------------------------

function matchHeader(headers, exactList, partialList) {
  const lower = headers.map((h) => String(h).toLowerCase().trim());
  for (const kw of exactList) {
    const idx = lower.indexOf(kw);
    if (idx >= 0) return headers[idx];
  }
  for (const kw of partialList) {
    const idx = lower.findIndex((h) => h.includes(kw));
    if (idx >= 0) return headers[idx];
  }
  return '';
}

export function autoMapEventHeaders(headers) {
  return {
    title: matchHeader(headers, ['title', 'summary', 'event', 'subject', 'event name'], ['title', 'event', 'summary', 'subject', 'name']),
    startDate: matchHeader(headers, ['start date', 'start', 'begin date', 'date'], ['start date', 'start', 'begin', 'date']),
    startTime: matchHeader(headers, ['start time', 'begin time', 'time'], ['start time', 'begin time']),
    endDate: matchHeader(headers, ['end date', 'end', 'finish date'], ['end date', 'end', 'finish']),
    endTime: matchHeader(headers, ['end time', 'finish time'], ['end time', 'finish time']),
    allDay: matchHeader(headers, ['all day', 'allday', 'all-day'], ['all day', 'allday']),
    location: matchHeader(headers, ['location', 'venue', 'room', 'place'], ['location', 'venue', 'place', 'room']),
    description: matchHeader(headers, ['description', 'details', 'notes', 'body'], ['description', 'detail', 'note']),
    categories: matchHeader(headers, ['categories', 'category', 'tags', 'type'], ['categor', 'tag']),
    url: matchHeader(headers, ['url', 'link', 'meeting link'], ['url', 'link']),
  };
}

export function autoMapContactHeaders(headers) {
  return {
    fullName: matchHeader(headers, ['full name', 'name', 'display name'], ['full name', 'display name']),
    firstName: matchHeader(headers, ['first name', 'given name', 'firstname'], ['first name', 'given']),
    lastName: matchHeader(headers, ['last name', 'family name', 'surname', 'lastname'], ['last name', 'family', 'surname']),
    email: matchHeader(headers, ['email', 'e-mail', 'e-mail address', 'e-mail 1 - value', 'primary email'], ['email', 'e-mail']),
    email2: matchHeader(headers, ['secondary email', 'e-mail 2 address', 'e-mail 2 - value', 'email 2'], ['email 2', 'e-mail 2', 'secondary email']),
    mobilePhone: matchHeader(headers, ['mobile phone', 'mobile', 'cell', 'cell phone', 'phone 1 - value', 'phone'], ['mobile', 'cell', 'phone 1']),
    workPhone: matchHeader(headers, ['work phone', 'business phone', 'office phone', 'phone 2 - value'], ['work phone', 'business phone', 'office']),
    homePhone: matchHeader(headers, ['home phone', 'home'], ['home phone']),
    organization: matchHeader(headers, ['organization', 'company', 'organization 1 - name', 'org'], ['organization', 'company', 'org']),
    jobTitle: matchHeader(headers, ['job title', 'title', 'role', 'organization 1 - title'], ['job title', 'role', 'position']),
    street: matchHeader(headers, ['street', 'address', 'business street', 'address 1 - street'], ['street', 'address']),
    city: matchHeader(headers, ['city', 'business city', 'address 1 - city'], ['city']),
    state: matchHeader(headers, ['state', 'region', 'province', 'business state', 'address 1 - region'], ['state', 'region', 'province']),
    postalCode: matchHeader(headers, ['postal code', 'zip', 'zip code', 'business postal code', 'address 1 - postal code'], ['postal', 'zip']),
    country: matchHeader(headers, ['country', 'business country/region', 'address 1 - country'], ['country']),
    website: matchHeader(headers, ['website', 'web page', 'url', 'website 1 - value'], ['website', 'web page', 'url']),
    birthday: matchHeader(headers, ['birthday', 'dob', 'birth date'], ['birthday', 'birth']),
    notes: matchHeader(headers, ['notes', 'note', 'comments'], ['note', 'comment']),
  };
}
