import IcsMergerConverterClient from '@/components/converters/IcsMergerConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { CalendarClusterLinks } from '@/components/converters/CalendarClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/ics-merger';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'ICS Merger Online Free — Combine Multiple .ics Calendar Files | Techolyze',
  description:
    'Combine multiple .ics iCalendar files into one clean calendar locally in your browser. Deduplicates events by UID or Title+Time, preserves VTIMEZONE blocks, and sorts chronologically.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'ICS Calendar Merger Online Free — Combine & Deduplicate .ics Files',
    description:
      'Merge multiple Google Calendar, Outlook, and Apple Calendar .ics exports locally with UID deduplication and zero server uploads.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'ICS Calendar Merger' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ICS Calendar Merger Online Free | Techolyze',
    description:
      'Merge multiple .ics calendar files into one deduplicated .ics file privately in your browser.',
  },
};

const faqs = [
  {
    question: 'How does duplicate removal work when merging .ics files?',
    answer:
      'You can deduplicate by Event UID (the RFC 5545 unique identifier shared across synced calendars), by Title + Start Time (useful when merging calendars exported from different accounts), or disable deduplication to keep every event.',
  },
  {
    question: 'Are reminders (VALARM), attendees, and recurring rules preserved?',
    answer:
      'Yes. Unlike basic mergers that rebuild events from scratch and drop fields, our merger preserves each VEVENT raw block—keeping VALARM reminders, ATTENDEE statuses, RRULE recurrences, and custom X- properties intact.',
  },
  {
    question: 'What happens to VTIMEZONE definitions across multiple files?',
    answer:
      'All VTIMEZONE blocks are collected and deduplicated by TZID so the combined .ics file stays compact and valid in Outlook and Apple Calendar.',
  },
  {
    question: 'Can I filter events to a specific date range while merging?',
    answer:
      'Yes. Use the optional Filter From Date and Filter To Date fields to trim old or future events during the merge.',
  },
];

export default function IcsMergerPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="ICS Calendar Merger"
        appDescription="Combine multiple .ics iCalendar files locally in your browser with UID or Title+Start deduplication, VTIMEZONE preservation, date filtering, and chronological sorting."
        breadcrumbTitle="ICS Calendar Merger"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="ICS Calendar Merger" />
      <IcsMergerConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Merge Multiple .ICS Calendar Files"
        steps={[
          {
            title: 'Select or Drop Multiple .ICS Files',
            body: 'Upload 2 or more .ics files at once, or drag additional files onto the dropzone to add them to the merge queue.',
          },
          {
            title: 'Choose Deduplication & Date Filter',
            body: 'Deduplicate overlapping invites by UID or Title + Start Time, and optionally restrict the output to a specific date window.',
          },
          {
            title: 'Merge & Inspect Events',
            body: 'Click Merge ICS Files to combine VTIMEZONE and VEVENT blocks, sort chronologically, and verify duplicate counts.',
          },
          {
            title: 'Download Combined .ICS',
            body: 'Save your unified .ics file and import it into Google Calendar, Outlook, or Apple Calendar.',
          },
        ]}
        howItWorksTitle="Lossless VEVENT & VTIMEZONE Merging"
        howItWorksParagraphs={[
          'When consolidating work, personal, and shared project calendars, pasting .ics files together in a text editor breaks the file because multiple BEGIN:VCALENDAR headers and duplicate VTIMEZONE definitions create syntax errors on import.',
          'Our merger parses every uploaded file, extracts and deduplicates VTIMEZONE definitions by TZID, retains original VEVENT blocks intact (including VALARM reminders and RRULE recurrences), removes duplicates, and wraps everything inside a single RFC 5545 VCALENDAR container.',
        ]}
        exampleTitle="Merging Two ICS Files with Overlapping Invites"
        inputExampleLabel="Queued Files (Sample)"
        inputExampleCode={`File 1: team-sprint-schedule.ics (2 events)
  - Sprint 14 Planning (UID: sprint-kickoff-2026@techolyze.com)
  - v2.4 Production Release Day (UID: launch-day-2026@techolyze.com)

File 2: client-meetings.ics (2 events)
  - Sprint 14 Planning (UID: sprint-kickoff-2026@techolyze.com) [Duplicate]
  - Enterprise Client Live Demo (UID: client-demo-2026@techolyze.com)`}
        outputExampleLabel="Merged Result"
        outputExampleCode={`Total Input Events: 4
Duplicates Removed (by UID): 1
Final Merged Events: 3 (Sorted Chronologically)
VTIMEZONE Blocks Preserved: 1 (America/New_York)`}
        specTitle="ICS Merger Capabilities"
        specRows={[
          { field: 'Deduplication', spec: 'UID | Title + Start | None', notes: 'Prevents duplicate meetings when merging overlapping exports.' },
          { field: 'Timezones', spec: 'VTIMEZONE Dedup by TZID', notes: 'Avoids duplicate TZID errors in Outlook & Apple Calendar.' },
          { field: 'Sorting', spec: 'Chronological by DTSTART', notes: 'Orders events cleanly across all source calendars.' },
          { field: 'Date Filtering', spec: 'Optional From / To Date', notes: 'Export only a specific quarter, semester, or year.' },
        ]}
        useCasesTitle="Common ICS Merger Use Cases"
        useCases={[
          'Combining multiple Google Calendar sub-calendars (Work, Personal, Holidays) into a single backup .ics file.',
          'Consolidating course schedules from several university classes into one importable file.',
          'Merging client project timelines or team vacation calendars before importing into Outlook.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'If duplicate events still appear after merging, switch Deduplication Mode from UID to Title + Start Time—some calendar apps regenerate UIDs on export.',
          'Need to analyze your merged calendar in a spreadsheet? Open the downloaded file in our ICS to Excel Converter.',
        ]}
        faqs={faqs}
      />

      <CalendarClusterLinks currentSlug="ics-merger" />
    </>
  );
}
