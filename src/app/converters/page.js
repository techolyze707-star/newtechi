import Link from 'next/link';

// Force static generation - prebuilt at build time
export const dynamic = 'force-static';
export const revalidate = false; // Permanent static cache

const pageUrl = 'https://techolyze.com/converters';

// Grouped for better UI/UX and scannability
const converterCategories = [
  {
    category: 'Binary, Firmware & ECU Calibration',
    items: [
      {
        title: 'BIN to XML Converter',
        href: '/converters/bin-to-xml',
        description: 'Extract .bin files into Structured Parameter XML, HexBlocks XML, or Base64 XML.',
        icon: (
          <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        ),
      },
      {
        title: 'XML to BIN Converter',
        href: '/converters/xml-to-bin',
        description: 'Compile Parameter, Table, HexBlock, or Base64 XML back into raw .bin images.',
        icon: (
          <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
          </svg>
        ),
      },
      {
        title: 'BIN to Intel HEX Converter',
        href: '/converters/bin-to-hex',
        description: 'Encode raw firmware .bin files into 32-bit Intel HEX (.hex) records.',
        icon: (
          <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
        ),
      },
      {
        title: 'Intel HEX to BIN Converter',
        href: '/converters/hex-to-bin',
        description: 'Decode .hex / .ihex records into padded .bin with line checksum verification.',
        icon: (
          <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
        ),
      },
      {
        title: 'BIN to SREC Converter',
        href: '/converters/bin-to-srec',
        description: 'Convert .bin binaries into Motorola S-Record (.srec / .s19 / S1-S3) files.',
        icon: (
          <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
          </svg>
        ),
      },
      {
        title: 'SREC to BIN Converter',
        href: '/converters/srec-to-bin',
        description: 'Decode Motorola S19, S28, S37, and MOT files back into raw .bin images.',
        icon: (
          <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        ),
      },
      {
        title: 'BIN to XCAL Converter',
        href: '/converters/bin-to-xcal',
        description: 'Reverse convert binary files to XCAL format (Intel HEX or XML).',
        icon: (
          <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
          </svg>
        ),
      },
      {
        title: 'XCAL to BIN Converter',
        href: '/converters/xcal-to-bin',
        description: 'Convert XCAL calibration files to BIN format for tuning workflows.',
        icon: (
          <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
        ),
      },
      {
        title: 'XCAL to XML Converter',
        href: '/converters/xcal-to-xml',
        description: 'Normalize Intel HEX or legacy .xcal files into clean, structured XML.',
        icon: (
          <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'XML to XCAL Converter',
        href: '/converters/xml-to-xcal',
        description: 'Compile calibration XML into Intel HEX or Calibration XML .xcal.',
        icon: (
          <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'BIN to XDF Generator',
        href: '/converters/bin-to-xdf',
        description: 'Auto-detect calibration blocks in .bin images and export TunerPro .xdf.',
        icon: (
          <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'Calendar, Schedule & Contacts',
    items: [
      {
        title: 'CSV to ICS Converter',
        href: '/converters/csv-to-ics',
        description: 'Convert CSV event spreadsheets into Google Calendar & Outlook .ics files.',
        icon: (
          <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'ICS to CSV Converter',
        href: '/converters/ics-to-csv',
        description: 'Extract iCalendar VEVENT blocks from .ics files into clean CSV tables.',
        icon: (
          <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'ICS to Excel (.xlsx) Converter',
        href: '/converters/ics-to-excel',
        description: 'Open any .ics calendar file directly in Microsoft Excel with auto-fit columns.',
        icon: (
          <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
      },
      {
        title: 'Excel (.xlsx) to ICS Converter',
        href: '/converters/excel-to-ics',
        description: 'Convert .xlsx, .xls, and .ods spreadsheets directly into .ics calendar imports.',
        icon: (
          <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'ICS to JSON Converter',
        href: '/converters/ics-to-json',
        description: 'Parse .ics schedules into Standard JSON, FullCalendar, or RFC 7265 jCal.',
        icon: (
          <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        ),
      },
      {
        title: 'JSON to ICS Converter',
        href: '/converters/json-to-ics',
        description: 'Convert JSON arrays, Google Calendar API JSON, and jCal into .ics files.',
        icon: (
          <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'ICS Calendar Merger',
        href: '/converters/ics-merger',
        description: 'Combine multiple .ics files locally with UID deduplication & date sorting.',
        icon: (
          <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'VCF to CSV Converter',
        href: '/converters/vcf-to-csv',
        description: 'Convert Apple, Android & Outlook .vcf vCards into CSV or Excel spreadsheets.',
        icon: (
          <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        ),
      },
      {
        title: 'CSV to VCF Converter',
        href: '/converters/csv-to-vcf',
        description: 'Turn CSV or Excel contact lists into vCard 3.0 / 4.0 (.vcf) files.',
        icon: (
          <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'Nepali Font, Unicode & Date Tools',
    items: [
      {
        title: 'Preeti to Unicode Converter',
        href: '/converters/preeti-to-unicode',
        description: 'Convert legacy Preeti font text into clean Nepali Devanagari Unicode.',
        icon: (
          <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
          </svg>
        ),
      },
      {
        title: 'Unicode to Preeti Converter',
        href: '/converters/unicode-to-preeti',
        description: 'Convert Nepali Unicode text to Preeti instantly with real-time output.',
        icon: (
          <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
          </svg>
        ),
      },
      {
        title: 'Romanized to Nepali Unicode',
        href: '/converters/romanized-to-unicode',
        description: 'Type Nepali phonetically in English letters and get instant Nepali Unicode.',
        icon: (
          <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        ),
      },
      {
        title: 'Romanized to Preeti Converter',
        href: '/converters/romanized-to-preeti',
        description: 'Type Nepali in English phonetics and get Preeti font output instantly.',
        icon: (
          <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        ),
      },
      {
        title: 'Kantipur to Unicode Converter',
        href: '/converters/kantipur-to-unicode',
        description: 'Convert legacy Kantipur newspaper and office font text into Nepali Unicode.',
        icon: (
          <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
      },
      {
        title: 'Unicode to Kantipur Converter',
        href: '/converters/unicode-to-kantipur',
        description: 'Convert standard Nepali Unicode into legacy Kantipur font encoding.',
        icon: (
          <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
      },
      {
        title: 'Fontasy Himali to Unicode',
        href: '/converters/fontasy-himali-to-unicode',
        description: 'Decode legacy Fontasy Himali TT Nepali documents into clean UTF-8 Unicode.',
        icon: (
          <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
        ),
      },
      {
        title: 'Nepali Date Converter (BS ↔ AD)',
        href: '/converters/nepali-date-converter',
        description: 'Convert Bikram Sambat (BS) and Gregorian (AD) dates accurately (2000–2099 BS).',
        icon: (
          <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'QuickBooks, Banking & Accounting',
    items: [
      {
        title: 'CSV & Excel to QBO Converter',
        href: '/converters/csv-to-qbo',
        description: 'Convert bank CSV/Excel statements into QuickBooks Web Connect (.qbo) files.',
        icon: (
          <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
      },
      {
        title: 'QBO to CSV & Excel Converter',
        href: '/converters/qbo-to-csv',
        description: 'Extract QuickBooks .qbo bank transactions into CSV or Excel (.xlsx).',
        icon: (
          <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
      },
      {
        title: 'QBO to IIF Converter',
        href: '/converters/qbo-to-iif',
        description: 'Convert QuickBooks Web Connect QBO files into IIF format safely.',
        icon: (
          <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
      },
      {
        title: 'IIF to CSV & Excel Converter',
        href: '/converters/iif-to-csv',
        description: 'Extract QuickBooks Desktop .iif tables (TRNS, CUST, VEND) to CSV/XLSX.',
        icon: (
          <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'CSV & Excel to IIF Converter',
        href: '/converters/csv-to-iif',
        description: 'Build balanced double-entry QuickBooks Desktop .iif files from CSV/Excel.',
        icon: (
          <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
      },
      {
        title: 'OFX to CSV & Excel Converter',
        href: '/converters/ofx-to-csv',
        description: 'Convert Open Financial Exchange (.ofx) statements into CSV or Excel.',
        icon: (
          <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        ),
      },
      {
        title: 'QFX to CSV & Excel Converter',
        href: '/converters/qfx-to-csv',
        description: 'Convert Quicken Web Connect (.qfx) files into CSV or Excel tables.',
        icon: (
          <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        ),
      },
      {
        title: 'SWIFT MT940 to CSV & Excel',
        href: '/converters/mt940-to-csv',
        description: 'Parse SWIFT MT940 (.sta/.mt940) bank statements into CSV or Excel.',
        icon: (
          <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'Developer Config & Format Converters',
    items: [
      {
        title: 'YML to INI Converter',
        href: '/converters/yml-to-ini',
        description: 'Translate YAML configuration into INI format quickly and safely.',
        icon: (
          <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        ),
      },
      {
        title: 'INI to YML Converter',
        href: '/converters/ini-to-yml',
        description: 'Convert [section] INI files and dot-keys into structured YAML.',
        icon: (
          <svg className="w-6 h-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        ),
      },
      {
        title: '.ENV to JSON Converter',
        href: '/converters/env-to-json',
        description: 'Convert .env environment files into formatted or minified JSON.',
        icon: (
          <svg className="w-6 h-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'JSON to .ENV Converter',
        href: '/converters/json-to-env',
        description: 'Flatten nested JSON objects into KEY=VALUE .env or shell exports.',
        icon: (
          <svg className="w-6 h-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'TOML to YAML Converter',
        href: '/converters/toml-to-yaml',
        description: 'Convert Cargo.toml, pyproject.toml, and Hugo TOML into clean YAML.',
        icon: (
          <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        ),
      },
      {
        title: 'YAML to TOML Converter',
        href: '/converters/yaml-to-toml',
        description: 'Convert YAML configuration trees into valid TOML 1.0 tables.',
        icon: (
          <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        ),
      },
      {
        title: 'Properties to YAML Converter',
        href: '/converters/properties-to-yaml',
        description: 'Convert Spring Boot application.properties into nested application.yml.',
        icon: (
          <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        ),
      },
      {
        title: 'YAML to Properties Converter',
        href: '/converters/yaml-to-properties',
        description: 'Flatten Spring Boot application.yml into dot-delimited .properties.',
        icon: (
          <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        ),
      },
      {
        title: '.ENV to YAML / K8s Secret',
        href: '/converters/dotenv-to-yaml',
        description: 'Convert .env files into Plain YAML, Kubernetes ConfigMap, or Base64 Secret YAML.',
        icon: (
          <svg className="w-6 h-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'Mass Spectrometry & Proteomics',
    items: [
      {
        title: 'MGF to mzML Converter',
        href: '/converters/mgf-to-mzml',
        description: 'Transform mass spectrometry MGF files to mzML format locally.',
        icon: (
          <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        ),
      },
      {
        title: 'mzML to MGF Converter',
        href: '/converters/mzml-to-mgf',
        description: 'Decode 32/64-bit & zlib .mzML spectra into Mascot Generic Format (.mgf).',
        icon: (
          <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        ),
      },
      {
        title: 'mzML to CSV Converter',
        href: '/converters/mzml-to-csv',
        description: 'Export mzML peak lists or TIC/Base Peak summaries to CSV for R, Python & Excel.',
        icon: (
          <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
      },
      {
        title: 'MGF to CSV Converter',
        href: '/converters/mgf-to-csv',
        description: 'Convert .mgf MS/MS ion peaks and precursor metadata into clean CSV tables.',
        icon: (
          <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'mzXML to MGF Converter',
        href: '/converters/mzxml-to-mgf',
        description: 'Decode legacy big-endian mzXML scans (with zlib) into Mascot .mgf.',
        icon: (
          <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: 'WIFF to mzML Guide (ProteoWizard)',
        href: '/converters/wiff-to-mzml-guide',
        description: 'Free step-by-step ProteoWizard MSConvert GUI & CLI guide for AB Sciex .wiff.',
        icon: (
          <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        ),
      },
    ],
  },
];

const faqs = [
  {
    question: "Are these file converters free to use?",
    answer: "Yes, all converters on Techolyze are 100% free to use with no hidden fees, subscriptions, or daily limits."
  },
  {
    question: "Is my data secure when converting files?",
    answer: "Absolutely. We prioritize your privacy by utilizing client-side processing. This means your files are converted locally within your web browser's memory and are never uploaded to our servers."
  },
  {
    question: "Do I need to install any software?",
    answer: "No installation is required. Our converters are entirely browser-based, meaning they work instantly on Windows, macOS, Linux, and mobile devices."
  }
];

// Extract flat list for Schema
const allConverters = converterCategories.flatMap(cat => cat.items);
const converterLinks = allConverters.map((converter, index) => ({
  '@type': 'ListItem',
  position: index + 1,
  name: converter.title,
  url: `https://techolyze.com${converter.href}`,
  description: converter.description,
}));

export const metadata = {
  title: 'Free Online File Converters & Developer Tools | Techolyze',
  description:
    'Discover 50+ free, secure, browser-based file converters. Convert Calendar (ICS/CSV/Excel/VCF), Nepali Fonts (Preeti/Unicode/Kantipur/BS-AD), QuickBooks (QBO/IIF/OFX/MT940), DevOps Configs (YAML/TOML/ENV/INI), Mass Spec (mzML/MGF), and ECU Binary files with zero uploads.',
  keywords: [
    'file converters',
    'online converters',
    'browser based conversion tools',
    'CSV to ICS',
    'ICS to Excel',
    'Preeti to Unicode',
    'Romanized to Unicode',
    'Nepali Date Converter',
    'CSV to QBO',
    'QBO to CSV',
    'MT940 to CSV',
    'ENV to JSON',
    'TOML to YAML',
    'Properties to YAML',
    'mzML to MGF',
    'BIN to XML',
    'BIN to HEX',
    'CSV to VCF',
    'QBO to IIF',
    'YAML to INI',
    'secure local file conversion',
    'romanized to preeti',
    'nepali preeti converter',
    'roman nepali to preeti'
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Free Online File Converters | Techolyze',
    description:
      'Fast, secure, and free browser-based conversion tools. Your data never leaves your device.',
    url: pageUrl,
    siteName: 'Techolyze',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Online File Converters | Techolyze',
    description:
      'Fast, secure, and free browser-based conversion tools. Your data never leaves your device.',
  },
};

export default function ConvertersPage() {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Techolyze Converters Hub',
      description: 'Main entry point for all free converter tools on Techolyze.',
      url: pageUrl,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: converterLinks,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://techolyze.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Converters',
          item: pageUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    }
  ];

  return (
    <main className="px-4 sm:px-6 md:px-12 py-12 md:py-20 bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Secure Online <span className="text-yellow-500">Converters</span>
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Fast, free, and privacy-focused. Our suite of professional tools processes your files locally in your browser—meaning your sensitive data never leaves your device.
          </p>
        </header>

        {/* Value Proposition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 bg-white dark:bg-zinc-900 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="font-bold text-xl text-zinc-900 dark:text-zinc-100">100% Secure</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Files are processed client-side via JavaScript. Zero server uploads.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 bg-white dark:bg-zinc-900 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h2 className="font-bold text-xl text-zinc-900 dark:text-zinc-100">Lightning Fast</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              No waiting in queues or downloading heavy software. Instant results.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 bg-white dark:bg-zinc-900 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-yellow-600 dark:text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="font-bold text-xl text-zinc-900 dark:text-zinc-100">Completely Free</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              No daily limits, no paywalls, and no hidden subscriptions.
            </p>
          </div>
        </div>

        {/* Converter Grid by Category */}
        <div className="space-y-12">
          {converterCategories.map((group) => (
            <section key={group.category}>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                {group.category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.items.map((converter) => (
                  <Link
                    key={converter.href}
                    href={converter.href}
                    className="group flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 hover:border-yellow-400 dark:hover:border-yellow-500"
                  >
                    <div>
                      <div className="mb-4">
                        {converter.icon}
                      </div>
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                        {converter.title}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {converter.description}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center text-sm font-semibold text-yellow-600 dark:text-yellow-500">
                      Launch Tool
                      <svg className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* FAQ Section */}
        <section className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{faq.question}</h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}