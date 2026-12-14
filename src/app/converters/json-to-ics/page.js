import JsonToIcsConverterClient from '@/components/converters/JsonToIcsConverterClient';
import { ClusterBreadcrumb } from '@/components/converters/BinaryClusterLinks';
import BinaryGuideLayout, { BinaryJsonLd } from '@/components/converters/BinaryGuideLayout';
import { CalendarClusterLinks } from '@/components/converters/CalendarClusterLinks';

export const dynamic = 'force-static';
export const revalidate = false;

const pageUrl = 'https://techolyze.com/converters/json-to-ics';
const ogImageUrl = 'https://techolyze.com/og-image.png';

export const metadata = {
  title: 'JSON to ICS Converter Online Free (Google Calendar JSON & jCal) | Techolyze',
  description:
    'Convert JSON event arrays, Google Calendar API v3 responses, FullCalendar feeds, or RFC 7265 jCal into importable .ics calendar files locally in your browser.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'JSON to ICS Converter Online Free — JSON & jCal to iCalendar',
    description:
      'Auto-detect and convert JSON event payloads, Google Calendar API items, or FullCalendar feeds into RFC 5545 .ics files.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'JSON to ICS Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JSON to ICS Converter Online Free | Techolyze',
    description:
      'Turn JSON event arrays, Google Calendar API JSON, and jCal into .ics files locally.',
  },
};

const faqs = [
  {
    question: 'Which JSON formats can this converter auto-detect?',
    answer:
      'It automatically detects plain event arrays ([{ title, start, end }]), wrapped objects ({ events: [...] } or { data: [...] }), Google Calendar API v3 responses ({ items: [...] }), FullCalendar event feeds (with extendedProps), and RFC 7265 jCal arrays.',
  },
  {
    question: 'What happens if an event in my JSON does not have an end timestamp?',
    answer:
      'For timed events missing an end field, the converter automatically calculates DTEND using your Default Duration setting (default 60 minutes). For all-day date-only events, it sets an exclusive next-day DTEND per RFC 5545.',
  },
  {
    question: 'Does it preserve event UIDs, locations, and recurrence rules?',
    answer:
      'Yes. Any id/uid, location, description, status, categories, rrule, url, organizer, or attendees fields present in your JSON objects are mapped into the corresponding RFC 5545 VEVENT properties.',
  },
  {
    question: 'Is my JSON API payload uploaded anywhere?',
    answer:
      'No. All JSON parsing and iCalendar generation run locally inside your browser.',
  },
];

export default function JsonToIcsPage() {
  return (
    <>
      <BinaryJsonLd
        pageUrl={pageUrl}
        appName="JSON to ICS Converter"
        appDescription="Convert JSON event arrays, Google Calendar API v3 JSON, FullCalendar feeds, and RFC 7265 jCal into RFC 5545 .ics calendar files locally."
        breadcrumbTitle="JSON to ICS Converter"
        faqs={faqs}
      />

      <ClusterBreadcrumb currentTitle="JSON to ICS Converter" />
      <JsonToIcsConverterClient />

      <BinaryGuideLayout
        quickStartTitle="How to Convert JSON to an ICS Calendar File"
        steps={[
          {
            title: 'Upload .JSON or Paste Payload',
            body: 'Drop a .json file or paste an event array, Google Calendar API response, FullCalendar feed, or jCal document.',
          },
          {
            title: 'Set Calendar Name & Timezone',
            body: 'Customize X-WR-CALNAME, select UTC, Floating, or an IANA timezone, and configure default event duration.',
          },
          {
            title: 'Auto-Detect & Compile VEVENTs',
            body: 'Click Convert JSON to ICS to normalize fields, fold lines at 75 octets, and verify every parsed event in the table preview.',
          },
          {
            title: 'Download or Copy .ICS',
            body: 'Download the validated .ics file for immediate import into Google Calendar, Outlook, or Apple Calendar.',
          },
        ]}
        howItWorksTitle="Auto-Detecting Developer & API Calendar Schemas"
        howItWorksParagraphs={[
          'Calendar APIs and frontend libraries use very different JSON shapes—Google Calendar API v3 nests dates under start.dateTime and items[], FullCalendar places custom metadata inside extendedProps, and RFC 7265 jCal uses positional arrays.',
          'Our converter inspects your JSON structure automatically, normalizes every event into RFC 5545 VEVENT blocks with proper CRLF line endings, backslash text escaping, and UTF-8 line folding, and lets you inspect the generated .ics before downloading.',
        ]}
        exampleTitle="Google Calendar API JSON vs. ICS Output"
        inputExampleLabel="Input JSON (Google Calendar API v3)"
        inputExampleCode={`{
  "summary": "Engineering Team Calendar",
  "items": [
    {
      "summary": "API Schema Freeze",
      "location": "Slack Huddle #api",
      "start": { "dateTime": "2026-04-08T14:00:00Z" },
      "end": { "dateTime": "2026-04-08T15:00:00Z" }
    }
  ]
}`}
        outputExampleLabel="Generated .ICS Output"
        outputExampleCode={`BEGIN:VCALENDAR
VERSION:2.0
X-WR-CALNAME:Engineering Team Calendar
BEGIN:VEVENT
DTSTART:20260408T140000Z
DTEND:20260408T150000Z
SUMMARY:API Schema Freeze
LOCATION:Slack Huddle #api
END:VEVENT
END:VCALENDAR`}
        specTitle="Supported Input JSON Keys"
        specRows={[
          { field: 'Title', spec: 'title | summary | name | subject', notes: 'Falls back to "Event N" if omitted.' },
          { field: 'Start / End', spec: 'start | startDate | dtstart | start.dateTime', notes: 'Supports ISO 8601, date-only YYYY-MM-DD, and Google Calendar objects.' },
          { field: 'Metadata', spec: 'location, description, status, categories, url', notes: 'Also read from FullCalendar extendedProps.' },
          { field: 'Recurrence', spec: 'rrule | recurrence[0]', notes: 'Emits standard RFC 5545 RRULE property.' },
        ]}
        useCasesTitle="Common JSON to ICS Use Cases"
        useCases={[
          'Converting exported Google Calendar API JSON backups into importable .ics files.',
          'Adding an "Export to Calendar (.ics)" payload from static site generators or REST API responses.',
          'Testing FullCalendar or jCal event fixtures inside Apple Calendar and Outlook.',
        ]}
        troubleshootingTitle="Tips & Troubleshooting"
        troubleshooting={[
          'Ensure JSON keys and strings use double quotes and no trailing commas—the parser validates strict JSON syntax.',
          'If your JSON dates omit timezone offsets and represent local times, switch Output Timezone to your specific IANA region or Floating.',
        ]}
        faqs={faqs}
      />

      <CalendarClusterLinks currentSlug="json-to-ics" />
    </>
  );
}
