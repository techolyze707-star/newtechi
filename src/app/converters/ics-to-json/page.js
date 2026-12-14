import IcsToJsonConverterClient from '@/components/converters/IcsToJsonConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { CalendarClusterLinks } from '@/components/converters/CalendarClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/ics-to-json';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'ICS to JSON Converter Online Free (jCal, FullCalendar & API JSON) | Techolyze',
  description:
    'Convert iCalendar (.ics) files to structured JSON, FullCalendar event feeds, or RFC 7265 jCal arrays locally in your browser. Zero uploads.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'ICS to JSON Converter Online — Standard, FullCalendar & jCal',
    description:
      'Parse .ics VEVENT blocks into clean JSON objects, FullCalendar feeds, or RFC 7265 jCal directly in your browser.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'ICS to JSON Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ICS to JSON Converter Online Free | Techolyze',
    description:
      'Extract .ics schedules to Standard JSON, FullCalendar JSON, or RFC 7265 jCal locally.',
  },
};

const faqs = [
  {
    question: 'What JSON output formats are supported?',
    answer:
      'You can export as a Standard Calendar Object ({ calendar, eventCount, events }), a flat Events Array ([...]), a FullCalendar Event Feed (with extendedProps), or standard RFC 7265 jCal (["vcalendar", ...]).',
  },
  {
    question: 'Are RRULE recurrence rules, attendees, and timezones preserved?',
    answer:
      'Yes. Each parsed event retains its UID, ISO timestamps, allDay flag, timezone/TZID, RRULE recurrence string, organizer, attendees array, categories, status, and URL.',
  },
  {
    question: 'Can I convert the JSON back to an .ics file later?',
    answer:
      'Yes. Our companion JSON to ICS Converter accepts every format produced by this tool—including Standard JSON, FullCalendar, and RFC 7265 jCal.',
  },
  {
    question: 'Does this send my calendar feed to an external API?',
    answer:
      'No. All parsing and JSON serialization happen strictly inside your browser with zero network requests.',
  },
];

export default function IcsToJsonPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="ICS to JSON Converter"
        appDescription="Convert RFC 5545 .ics calendar files into Standard JSON, FullCalendar event objects, or RFC 7265 jCal locally in your browser."
        breadcrumbTitle="ICS to JSON Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="ICS to JSON Converter" />
      <IcsToJsonConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert ICS to JSON"
        steps={[
          {
            title: 'Upload .ICS or Paste iCalendar Text',
            body: 'Drop an .ics file or paste raw VCALENDAR text directly into the editor.',
          },
          {
            title: 'Choose Target JSON Schema',
            body: 'Pick Standard Calendar Object, Events Array, FullCalendar Event Feed, or RFC 7265 jCal.',
          },
          {
            title: 'Customize Formatting',
            body: 'Select 2-space pretty print, 4-space indent, or minified single-line JSON, and choose whether to omit empty properties.',
          },
          {
            title: 'Copy or Download .JSON',
            body: 'Copy the structured JSON directly to your clipboard or download it as a .json file.',
          },
        ]}
        howItWorksTitle="Why Developers Convert ICS to JSON & jCal"
        howItWorksParagraphs={[
          'RFC 5545 iCalendar uses a line-oriented text syntax with 75-octet line folding and escaped characters that is awkward to consume in React, Node.js, or Python frontends. Converting .ics feeds into JSON lets web apps render events immediately without shipping a heavy parser.',
          'In addition to clean developer-friendly JSON and FullCalendar-ready objects, this tool supports RFC 7265 jCal—the official IETF JSON representation of iCalendar data.',
        ]}
        exampleTitle="Real ICS vs. FullCalendar JSON Output"
        inputExampleLabel="Input .ICS VEVENT"
        inputExampleCode={`BEGIN:VEVENT
UID:evt-42@techolyze.com
DTSTART:20260401T140000Z
DTEND:20260401T150000Z
SUMMARY:API Release Review
LOCATION:Zoom
END:VEVENT`}
        outputExampleLabel="FullCalendar JSON Output"
        outputExampleCode={`[
  {
    "id": "evt-42@techolyze.com",
    "title": "API Release Review",
    "start": "2026-04-01T14:00:00Z",
    "end": "2026-04-01T15:00:00Z",
    "allDay": false,
    "extendedProps": {
      "location": "Zoom",
      "timezone": "UTC"
    }
  }
]`}
        specTitle="Supported JSON Output Schemas"
        specRows={[
          { field: 'Standard Object', spec: '{ calendar, eventCount, events }', notes: 'Includes calendar metadata plus clean normalized event objects.' },
          { field: 'Events Array', spec: '[ { uid, title, start, ... } ]', notes: 'Flat array ideal for REST APIs, jq scripts, and database seeding.' },
          { field: 'FullCalendar', spec: 'Event Object + extendedProps', notes: 'Drop-in feed compatible with FullCalendar v5/v6.' },
          { field: 'RFC 7265 jCal', spec: '["vcalendar", [...], [...]]', notes: 'Official IETF JSON representation of iCalendar.' },
        ]}
        useCasesTitle="Common ICS to JSON Use Cases"
        useCases={[
          'Feeding exported Google or Apple calendars into FullCalendar or custom React schedule UIs.',
          'Inspecting recurring events, attendee lists, and timezone parameters during API debugging.',
          'Transforming legacy .ics backups into JSON documents for MongoDB or PostgreSQL seeding.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Enable Include Empty Fields if your downstream TypeScript or API validator expects every key to be present.',
          'Select Minified (Single Line) indentation when embedding JSON payloads into environment variables or API fixtures.',
        ]}
        faqs={faqs}
      />

      <CalendarClusterLinks currentSlug="ics-to-json" />
    </>
  );
}
