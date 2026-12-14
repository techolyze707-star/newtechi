import ExcelToIcsConverterClient from '@/components/converters/ExcelToIcsConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { CalendarClusterLinks } from '@/components/converters/CalendarClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/excel-to-ics';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'Excel to ICS Converter Online Free (.xlsx / .xls to iCalendar) | Techolyze',
  description:
    'Convert Microsoft Excel (.xlsx, .xls, .ods) event spreadsheets directly into .ics calendar files for Google Calendar, Outlook, and Apple Calendar. Zero uploads.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Excel (.xlsx) to ICS Converter Online Free',
    description:
      'Upload any .xlsx or .xls workbook, map your schedule columns, and generate an importable .ics calendar file locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Excel to ICS Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Excel to ICS Converter Online Free | Techolyze',
    description:
      'Convert .xlsx and .xls event spreadsheets directly into .ics calendar imports locally.',
  },
};

const faqs = [
  {
    question: 'Do I have to export my Excel sheet to CSV before converting to ICS?',
    answer:
      'No. This tool reads native .xlsx, .xls, and .ods spreadsheets directly in your browser using SheetJS, preserving Excel date serial numbers and multi-line descriptions without CSV encoding glitches.',
  },
  {
    question: 'Does it support multi-sheet Excel workbooks?',
    answer:
      'Yes. When your workbook has multiple tabs, a Worksheet selector appears so you can choose exactly which tab to convert into .ics events.',
  },
  {
    question: 'What if my start date and start time are in separate Excel columns?',
    answer:
      'You can map Start Date and Start Time (as well as End Date and End Time) independently. The converter merges them into valid RFC 5545 timestamps automatically.',
  },
  {
    question: 'Will the generated .ics file import into Outlook and Google Calendar?',
    answer:
      'Yes. Every event includes a unique UID, DTSTAMP, folded lines, and properly formatted UTC, TZID, or all-day VALUE=DATE dates compatible with Outlook, Google Calendar, and Apple Calendar.',
  },
];

export default function ExcelToIcsPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="Excel (.xlsx) to ICS Converter"
        appDescription="Convert Microsoft Excel (.xlsx, .xls, .ods) spreadsheets into RFC 5545 iCalendar (.ics) files locally in your browser with multi-sheet support and automatic column mapping."
        breadcrumbTitle="Excel to ICS Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="Excel to ICS Converter" />
      <ExcelToIcsConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert an Excel Spreadsheet (.XLSX) to ICS"
        steps={[
          {
            title: 'Upload Excel Workbook',
            body: 'Drop your .xlsx, .xls, or .ods file (or download our ready-to-fill .xlsx schedule template).',
          },
          {
            title: 'Pick Worksheet & Timezone',
            body: 'If your workbook has multiple tabs, select the schedule sheet and pick UTC, Floating, or an IANA timezone.',
          },
          {
            title: 'Confirm Auto-Mapped Columns',
            body: 'Verify Event Title and Start Date plus optional Start Time, End Date, End Time, Location, and Description columns.',
          },
          {
            title: 'Generate & Import .ICS',
            body: 'Click Convert Excel to ICS, review the preview, and import the downloaded .ics file into Google Calendar, Outlook, or Apple Calendar.',
          },
        ]}
        howItWorksTitle="Direct Excel Parsing Without CSV Formatting Pitfalls"
        howItWorksParagraphs={[
          'Exporting Excel schedules to CSV often corrupts date formats, strips leading zeros, or breaks UTF-8 characters. By reading .xlsx and .xls workbooks directly in your browser with SheetJS, Excel date cells and serial timestamps are decoded accurately on the first try.',
          'The converter handles combined date-time columns, split Date + Time columns, all-day events, and missing end times (using your configurable default duration), outputting strict RFC 5545 VCALENDAR text.',
        ]}
        exampleTitle="Excel Sheet vs. Generated ICS Output"
        inputExampleLabel="Excel Worksheet Row"
        inputExampleCode={`| Title                 | Start Date | Start Time | End Time | Location          |
| Product Roadmap Sync  | 2026-03-10 | 09:30      | 11:00    | Conference Room B |`}
        outputExampleLabel="Generated .ICS VEVENT"
        outputExampleCode={`BEGIN:VEVENT
UID:cal-1741600000-0@techolyze.com
DTSTAMP:20260301T120000Z
DTSTART:20260310T093000Z
DTEND:20260310T110000Z
SUMMARY:Product Roadmap Sync
LOCATION:Conference Room B
END:VEVENT`}
        specTitle="Supported Excel & Calendar Options"
        specRows={[
          { field: 'Input Formats', spec: '.xlsx, .xls, .ods, .csv', notes: 'Reads multi-sheet workbooks and native Excel serial dates.' },
          { field: 'Date/Time Mapping', spec: 'Combined or Split Columns', notes: 'Map Date + Time separately or as a single datetime cell.' },
          { field: 'All-Day Detection', spec: 'Auto or Explicit Column', notes: 'Emits VALUE=DATE with exclusive next-day DTEND per RFC 5545.' },
          { field: 'Timezone Modes', spec: 'UTC, Floating, or TZID', notes: 'Supports major global IANA timezones.' },
        ]}
        useCasesTitle="Common Excel to ICS Use Cases"
        useCases={[
          'Importing university class schedules, exam timetables, and academic calendars into personal phones.',
          'Turning project launch plans, editorial calendars, and shift rosters from Excel into team Outlook/Google calendars.',
          'Bulk-creating recurring deadline reminders or conference itineraries without typing events one by one.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Ensure the first non-empty row in your Excel worksheet contains column headers like Title, Start Date, and Location.',
          'For events spanning midnight or missing an End Time, set Default Duration (Minutes) or map an explicit End Date column.',
        ]}
        faqs={faqs}
      />

      <CalendarClusterLinks currentSlug="excel-to-ics" />
    </>
  );
}
