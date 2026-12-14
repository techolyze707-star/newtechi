import IcsToExcelConverterClient from '@/components/converters/IcsToExcelConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { CalendarClusterLinks } from '@/components/converters/CalendarClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/ics-to-excel';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'ICS to Excel (.xlsx) Converter — Open .ics Files in Excel Free | Techolyze',
  description:
    'Convert .ics calendar files directly into Microsoft Excel (.xlsx or .xls) workbooks in your browser. Auto-fitted columns, Summary tab, and zero server uploads.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'ICS to Excel (.xlsx) Converter — Open .ics Calendar in Excel',
    description:
      'Turn any Google Calendar, Outlook, or Apple .ics file into a formatted Excel (.xlsx) spreadsheet locally in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'ICS to Excel Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ICS to Excel (.xlsx) Converter Free | Techolyze',
    description:
      'Open .ics files in Excel as formatted .xlsx spreadsheets with auto-fit columns and zero uploads.',
  },
};

const faqs = [
  {
    question: 'How do I open an .ics file in Excel without garbled text?',
    answer:
      'Opening a raw .ics file directly in Excel shows raw BEGIN:VEVENT lines instead of a spreadsheet. Upload the .ics file here and click Download .XLSX to generate a native Excel workbook with separate Title, Start Date, Start Time, End Date, Location, and Description columns.',
  },
  {
    question: 'Does this converter generate real .xlsx files or renamed CSV files?',
    answer:
      'It generates genuine binary Office Open XML (.xlsx) and legacy (.xls) workbooks in your browser using SheetJS, complete with auto-fitted column widths and an optional Summary worksheet.',
  },
  {
    question: 'Can I edit the Excel file and convert it back to ICS?',
    answer:
      'Yes. After editing your schedule in Microsoft Excel or Google Sheets, use our Excel to ICS Converter to turn the updated .xlsx workbook right back into an importable .ics file.',
  },
  {
    question: 'Is my calendar schedule private?',
    answer:
      'Yes. Parsing and Excel workbook creation happen 100% locally in your browser memory—no calendar files ever touch a remote server.',
  },
];

export default function IcsToExcelPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="ICS to Excel (.xlsx) Converter"
        appDescription="Convert .ics iCalendar files into native Microsoft Excel (.xlsx and .xls) workbooks locally in your browser with auto-fitted columns and summary metrics."
        breadcrumbTitle="ICS to Excel Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="ICS to Excel Converter" />
      <IcsToExcelConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Open an .ICS File in Microsoft Excel"
        steps={[
          {
            title: 'Upload Your .ICS Calendar',
            body: 'Drag and drop an .ics export from Outlook, Google Calendar, Apple Calendar, or Microsoft Teams.',
          },
          {
            title: 'Choose .XLSX Format & Sheet Name',
            body: 'Keep modern Excel (.xlsx) or switch to legacy (.xls), customize the worksheet tab name, and toggle the Summary tab.',
          },
          {
            title: 'Filter Calendar Columns',
            body: 'Include essential schedule columns or add Organizer, Attendees, RRULE recurrence, Status, and UID fields.',
          },
          {
            title: 'Download Native Excel Workbook',
            body: 'Click Download .XLSX to save a formatted spreadsheet with auto-fitted column widths ready for filtering and pivot tables.',
          },
        ]}
        howItWorksTitle="Native Excel (.XLSX) Generation vs. Raw ICS"
        howItWorksParagraphs={[
          'When you double-click an .ics file, Windows and macOS launch a calendar app rather than Excel—and forcing Excel to open the file raw dumps unformatted iCalendar tags down a single column.',
          'This tool parses RFC 5545 VEVENT records in memory, splits dates and times into clean sortable columns, computes event durations, and builds a true binary .xlsx workbook via SheetJS with automatic column width sizing and an optional Summary worksheet.',
        ]}
        exampleTitle="ICS Input vs. Excel Worksheet Output"
        inputExampleLabel="Uploaded .ICS Event"
        inputExampleCode={`BEGIN:VEVENT
SUMMARY:Q1 Budget Review
DTSTART:20260320T130000Z
DTEND:20260320T143000Z
LOCATION:Boardroom A
END:VEVENT`}
        outputExampleLabel="Excel Worksheet Row (.XLSX)"
        outputExampleCode={`| Title            | Start Date | Start Time | End Date   | End Time | Duration | Location    |
| Q1 Budget Review | 2026-03-20 | 13:00      | 2026-03-20 | 14:30    | 1h 30m   | Boardroom A |`}
        specTitle="Excel Workbook Output Features"
        specRows={[
          { field: 'Formats', spec: '.xlsx (OOXML) & .xls (BIFF8)', notes: 'Compatible with Excel 2007–365, LibreOffice Calc, and Google Sheets.' },
          { field: 'Column Sizing', spec: 'Auto-fit wch (12–48 chars)', notes: 'Prevents ### date truncation and clipped event titles.' },
          { field: 'Summary Sheet', spec: 'Optional 2nd Tab', notes: 'Includes total events, all-day count, recurring count, and date span.' },
          { field: 'Date Formats', spec: 'ISO / US / EU', notes: 'Matches your regional Excel reporting conventions.' },
        ]}
        useCasesTitle="Common ICS to Excel Use Cases"
        useCases={[
          'Building client billing reports, billable hour summaries, and project timelines from calendar exports.',
          'Reviewing team schedules, shift rosters, or academic timetables in Microsoft Excel.',
          'Sharing readable schedules with stakeholders who prefer Excel spreadsheets over calendar subscriptions.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Excel worksheet tab names are limited to 31 characters by specification; longer names are trimmed automatically.',
          'If you need to inspect attendee emails or recurrence patterns, click Select All above the column selector before downloading.',
        ]}
        faqs={faqs}
      />

      <CalendarClusterLinks currentSlug="ics-to-excel" />
    </>
  );
}
