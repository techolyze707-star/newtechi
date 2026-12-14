import IcsToCsvConverterClient from '@/components/converters/IcsToCsvConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { CalendarClusterLinks } from '@/components/converters/CalendarClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/ics-to-csv';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'ICS to CSV Converter Online Free (Export iCalendar to CSV) | Techolyze',
  description:
    'Convert .ics and .ical calendar files into clean CSV spreadsheets locally in your browser. Extract Google Calendar, Outlook, and Apple Calendar VEVENT blocks for Excel and reporting.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'ICS to CSV Converter Online Free — Export iCalendar to CSV',
    description:
      'Parse .ics calendar VEVENT blocks into clean CSV tables with custom columns, date formats, and UTF-8 BOM support. 100% browser-based.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'ICS to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ICS to CSV Converter Online Free | Techolyze',
    description:
      'Convert .ics calendar files to CSV locally in your browser with zero uploads.',
  },
};

const faqs = [
  {
    question: 'Does this ICS to CSV converter handle folded lines and escaped commas?',
    answer:
      'Yes. Per RFC 5545, long iCalendar lines are folded across multiple lines starting with a space or tab, and commas or semicolons inside descriptions are backslash-escaped. Our parser unfolds and unescapes every VEVENT property cleanly before writing CSV.',
  },
  {
    question: 'Why should I keep UTF-8 BOM enabled for Excel?',
    answer:
      'Microsoft Excel on Windows defaults to ANSI encoding when opening plain UTF-8 CSV files, which corrupts accented characters and emojis. Including a UTF-8 Byte Order Mark (BOM) ensures Excel opens international text and symbols properly.',
  },
  {
    question: 'Will VALARM reminder blocks overwrite my event title or description?',
    answer:
      'No. Nested BEGIN:VALARM blocks inside a VEVENT are isolated during parsing so reminder summaries or descriptions never overwrite your main event title or notes.',
  },
  {
    question: 'Is my private calendar data uploaded to a server?',
    answer:
      'Never. All .ics parsing, column filtering, and CSV generation run locally inside your browser using JavaScript.',
  },
];

export default function IcsToCsvPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="ICS to CSV Converter"
        appDescription="Convert RFC 5545 iCalendar (.ics) files into clean CSV spreadsheets locally in your browser with column selection and Excel UTF-8 BOM support."
        breadcrumbTitle="ICS to CSV Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="ICS to CSV Converter" />
      <IcsToCsvConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert an ICS File to CSV"
        steps={[
          {
            title: 'Upload or Paste .ICS Data',
            body: 'Drop any Google Calendar, Outlook, or Apple Calendar .ics / .ical file into the dropzone or switch to Paste Text.',
          },
          {
            title: 'Pick Delimiter & Date Format',
            body: 'Choose Comma (standard CSV), Semicolon (European Excel), or Tab (TSV), and select ISO, US, or European date formatting.',
          },
          {
            title: 'Select Export Columns',
            body: 'Keep the essential calendar columns or toggle extra metadata such as Timezone, RRULE recurrence, Organizer, Attendees, and UID.',
          },
          {
            title: 'Preview & Download .CSV',
            body: 'Inspect the live table preview, copy the raw CSV output, or download your .csv file with UTF-8 BOM ready for Excel.',
          },
        ]}
        howItWorksTitle="How iCalendar (.ICS) to CSV Extraction Works"
        howItWorksParagraphs={[
          'An .ics file stores schedules as hierarchical text blocks (VCALENDAR -> VEVENT -> VALARM) with RFC 5545 line folding at 75 octets and escaped punctuation. Spreadsheets cannot read this nested structure directly.',
          'Our converter unfolds every continuation line, isolates nested alarm blocks, extracts DTSTART/DTEND timestamps (both UTC and TZID-qualified or all-day VALUE=DATE values), computes duration, and serializes RFC 4180 CSV rows locally in your browser.',
        ]}
        exampleTitle="Real ICS vs. CSV Output"
        inputExampleLabel="Input .ICS (VEVENT Block)"
        inputExampleCode={`BEGIN:VEVENT
UID:sprint-14@techolyze.com
DTSTART;TZID=America/New_York:20260316T093000
DTEND;TZID=America/New_York:20260316T103000
SUMMARY:Sprint 14 Planning
LOCATION:Engineering War Room
END:VEVENT`}
        outputExampleLabel="Generated CSV Output"
        outputExampleCode={`Title,Start Date,Start Time,End Date,End Time,All Day,Location
Sprint 14 Planning,2026-03-16,09:30,2026-03-16,10:30,No,Engineering War Room`}
        specTitle="Supported ICS Properties Extracted"
        specRows={[
          { field: 'SUMMARY / LOCATION / DESCRIPTION', spec: 'Text (Unescaped)', notes: 'Unfolds multi-line values and unescapes \\, \\; \\n.' },
          { field: 'DTSTART / DTEND', spec: 'UTC, TZID, or VALUE=DATE', notes: 'Splits into clean Start/End Date, Time, and All Day columns.' },
          { field: 'RRULE', spec: 'Recurrence Rule', notes: 'Preserves strings like FREQ=WEEKLY;COUNT=4 for reporting.' },
          { field: 'ORGANIZER / ATTENDEE', spec: 'CN + mailto:', notes: 'Formats participant names and email addresses cleanly.' },
        ]}
        useCasesTitle="Common ICS to CSV Use Cases"
        useCases={[
          'Exporting Google Calendar or Outlook work hours into CSV for client billing and timesheets.',
          'Auditing team event schedules, recurring meetings, and room bookings in spreadsheets.',
          'Migrating calendar data between platforms or editing events in bulk before converting back with CSV to ICS.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If columns all appear in column A in European Excel, switch the Delimiter option to Semicolon (;).',
          'To keep Microsoft Excel from stripping leading zeros or breaking UTF-8 accents, leave Include UTF-8 BOM enabled.',
        ]}
        faqs={faqs}
      />

      <CalendarClusterLinks currentSlug="ics-to-csv" />
    </>
  );
}
