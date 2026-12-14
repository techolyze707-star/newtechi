'use client';

import { useMemo, useState } from 'react';
import {
  adToBs,
  bsToAd,
  calculateAgeFromAd,
  getBsMonthDays,
  NEPALI_DAYS_EN,
  NEPALI_MONTHS_EN,
  NEPALI_MONTHS_NP,
  toNepaliDigits,
} from '@/lib/nepali-codecs';

const BS_YEARS = Array.from({ length: 100 }, (_, i) => 2000 + i);
const AD_YEARS = Array.from({ length: 101 }, (_, i) => 1943 + i);
const AD_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function getDaysInAdMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export default function NepaliDateConverterClient() {
  const todayAd = useMemo(() => {
    const now = new Date();
    return {
      y: now.getFullYear(),
      m: now.getMonth() + 1,
      d: now.getDate(),
    };
  }, []);

  const todayBs = useMemo(() => {
    try {
      return adToBs(todayAd.y, todayAd.m, todayAd.d);
    } catch {
      return adToBs(2026, 12, 14);
    }
  }, [todayAd]);

  // BS -> AD state
  const [bsYear, setBsYear] = useState(todayBs.year);
  const [bsMonth, setBsMonth] = useState(todayBs.month);
  const [bsDay, setBsDay] = useState(todayBs.day);

  // AD -> BS state
  const [adYear, setAdYear] = useState(todayAd.y);
  const [adMonth, setAdMonth] = useState(todayAd.m);
  const [adDay, setAdDay] = useState(todayAd.d);

  const [copiedKey, setCopiedKey] = useState('');

  const bsMaxDays = useMemo(() => getBsMonthDays(bsYear, bsMonth), [bsYear, bsMonth]);
  const safeBsDay = Math.min(bsDay, bsMaxDays);

  const bsToAdResult = useMemo(() => {
    try {
      return { ok: true, data: bsToAd(bsYear, bsMonth, safeBsDay) };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }, [bsYear, bsMonth, safeBsDay]);

  const adMaxDays = useMemo(() => getDaysInAdMonth(adYear, adMonth), [adYear, adMonth]);
  const safeAdDay = Math.min(adDay, adMaxDays);

  const adToBsResult = useMemo(() => {
    try {
      return { ok: true, data: adToBs(adYear, adMonth, safeAdDay) };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }, [adYear, adMonth, safeAdDay]);

  const bsAge = useMemo(() => {
    if (!bsToAdResult.ok) return null;
    return calculateAgeFromAd(bsToAdResult.data.iso);
  }, [bsToAdResult]);

  // Monthly BS calendar grid for selected BS year/month
  const calendarCells = useMemo(() => {
    try {
      const firstDayAd = bsToAd(bsYear, bsMonth, 1);
      const firstDow = NEPALI_DAYS_EN.indexOf(firstDayAd.weekdayEn);
      const cells = [];
      for (let i = 0; i < firstDow; i += 1) {
        cells.push(null);
      }
      for (let day = 1; day <= bsMaxDays; day += 1) {
        cells.push(day);
      }
      return cells;
    } catch {
      return [];
    }
  }, [bsYear, bsMonth, bsMaxDays]);

  async function copyText(key, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1400);
    } catch {
      // Ignore clipboard failure
    }
  }

  return (
    <section className="g-px pb-12 pt-2">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-6 shadow-[0_0_0_1px_rgba(234,179,8,0.15)] md:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-yellow-500/40 bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-300">
              Bikram Sambat ↔ Gregorian
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Nepali Date Converter (BS to AD &amp; AD to BS)
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
              Instantly convert Bikram Sambat (BS) dates to English Gregorian (AD) dates and vice
              versa across 2000 BS – 2099 BS (1943 AD – 2043 AD) with Nepali calendar grid &amp; age
              calculator.
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-yellow-500/40 bg-yellow-500/10 px-5 py-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-yellow-300">
              Today&apos;s Nepali Date
            </p>
            <p className="mt-1 text-lg font-extrabold text-white">{todayBs.formattedNp}</p>
            <p className="text-xs text-zinc-300">
              {todayBs.formattedEn} &bull; {todayBs.weekdayEn} ({todayBs.adIso})
            </p>
          </div>
        </div>

        {/* Dual Converter Panels */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* BS -> AD */}
          <div className="rounded-xl border border-zinc-700 bg-zinc-900/75 p-5">
            <h2 className="text-lg font-bold text-white">BS to AD (Nepali to English)</h2>
            <p className="mt-1 text-xs text-zinc-400">Select Bikram Sambat year, month, and day</p>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <label className="block text-xs font-semibold text-zinc-300">
                BS Year
                <select
                  value={bsYear}
                  onChange={(e) => setBsYear(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-2 text-sm text-white"
                >
                  {BS_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y} ({toNepaliDigits(y)})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold text-zinc-300">
                BS Month
                <select
                  value={bsMonth}
                  onChange={(e) => setBsMonth(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-2 text-sm text-white"
                >
                  {NEPALI_MONTHS_EN.map((mName, idx) => (
                    <option key={mName} value={idx + 1}>
                      {idx + 1}. {mName} ({NEPALI_MONTHS_NP[idx]})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold text-zinc-300">
                BS Day
                <select
                  value={safeBsDay}
                  onChange={(e) => setBsDay(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-2 text-sm text-white"
                >
                  {Array.from({ length: bsMaxDays }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      {d} ({toNepaliDigits(d)})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {bsToAdResult.ok ? (
              <div className="mt-5 rounded-xl border border-yellow-500/30 bg-zinc-950 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-yellow-300">
                  Converted English (AD) Date
                </p>
                <p className="mt-1.5 text-2xl font-extrabold text-white">
                  {bsToAdResult.data.formatted}
                </p>
                <p className="mt-1 text-sm text-zinc-300">
                  {bsToAdResult.data.weekdayEn} ({bsToAdResult.data.weekdayNp}) &bull; ISO:{' '}
                  <span className="font-mono text-yellow-300">{bsToAdResult.data.iso}</span>
                </p>
                {bsAge && (
                  <p className="mt-2 text-xs text-zinc-400">
                    Age from this date:{' '}
                    <strong className="text-zinc-200">
                      {bsAge.years} yrs, {bsAge.months} mos, {bsAge.days} days
                    </strong>
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => copyText('bs2ad', `${bsToAdResult.data.formatted} (${bsToAdResult.data.iso})`)}
                  className="mt-3 rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700"
                >
                  {copiedKey === 'bs2ad' ? 'Copied!' : 'Copy AD Date'}
                </button>
              </div>
            ) : (
              <div className="mt-5 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
                {bsToAdResult.error}
              </div>
            )}
          </div>

          {/* AD -> BS */}
          <div className="rounded-xl border border-zinc-700 bg-zinc-900/75 p-5">
            <h2 className="text-lg font-bold text-white">AD to BS (English to Nepali)</h2>
            <p className="mt-1 text-xs text-zinc-400">Select Gregorian year, month, and day</p>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <label className="block text-xs font-semibold text-zinc-300">
                AD Year
                <select
                  value={adYear}
                  onChange={(e) => setAdYear(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-2 text-sm text-white"
                >
                  {AD_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold text-zinc-300">
                AD Month
                <select
                  value={adMonth}
                  onChange={(e) => setAdMonth(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-2 text-sm text-white"
                >
                  {AD_MONTHS.map((mName, idx) => (
                    <option key={mName} value={idx + 1}>
                      {idx + 1}. {mName}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold text-zinc-300">
                AD Day
                <select
                  value={safeAdDay}
                  onChange={(e) => setAdDay(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-2 text-sm text-white"
                >
                  {Array.from({ length: adMaxDays }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {adToBsResult.ok ? (
              <div className="mt-5 rounded-xl border border-yellow-500/30 bg-zinc-950 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-yellow-300">
                  Converted Nepali (BS) Date
                </p>
                <p className="mt-1.5 text-2xl font-extrabold text-white">
                  {adToBsResult.data.formattedNp}
                </p>
                <p className="mt-1 text-sm text-zinc-300">
                  {adToBsResult.data.formattedEn} &bull; {adToBsResult.data.weekdayNp} (
                  {adToBsResult.data.weekdayEn})
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  BS ISO: {adToBsResult.data.bsIso}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      'ad2bs',
                      `${adToBsResult.data.formattedNp} (${adToBsResult.data.formattedEn})`
                    )
                  }
                  className="mt-3 rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700"
                >
                  {copiedKey === 'ad2bs' ? 'Copied!' : 'Copy BS Date'}
                </button>
              </div>
            ) : (
              <div className="mt-5 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
                {adToBsResult.error}
              </div>
            )}
          </div>
        </div>

        {/* Interactive BS Monthly Calendar */}
        {calendarCells.length > 0 && (
          <div className="mt-7 rounded-xl border border-zinc-700 bg-zinc-900/75 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-white">
                {NEPALI_MONTHS_EN[bsMonth - 1]} {bsYear} BS ({NEPALI_MONTHS_NP[bsMonth - 1]}{' '}
                {toNepaliDigits(bsYear)})
              </h2>
              <p className="text-xs text-zinc-400">Click any day to inspect its exact AD date</p>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-xs">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((dow, idx) => (
                <div
                  key={dow}
                  className={`py-1.5 font-bold uppercase tracking-wider ${
                    idx === 6 ? 'text-red-400' : 'text-zinc-400'
                  }`}
                >
                  {dow}
                </div>
              ))}
              {calendarCells.map((day, idx) => {
                if (!day) {
                  return <div key={`empty-${idx}`} className="h-10 rounded-lg bg-zinc-950/30" />;
                }
                const isSelected = day === safeBsDay;
                const isToday =
                  bsYear === todayBs.year && bsMonth === todayBs.month && day === todayBs.day;
                const isSaturday = idx % 7 === 6;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setBsDay(day)}
                    className={`flex h-10 flex-col items-center justify-center rounded-lg border text-xs font-semibold transition ${
                      isSelected
                        ? 'border-yellow-400 bg-yellow-400 text-zinc-950'
                        : isToday
                          ? 'border-emerald-400/70 bg-emerald-500/15 text-emerald-200'
                          : isSaturday
                            ? 'border-zinc-800 bg-zinc-950/80 text-red-400 hover:border-zinc-600'
                            : 'border-zinc-800 bg-zinc-950/80 text-zinc-200 hover:border-zinc-600'
                    }`}
                  >
                    <span>{toNepaliDigits(day)}</span>
                    <span className="text-[10px] opacity-75">{day}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-6 rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-200">
          100% Client-Side: Accurate Nepal Panchanga Bikram Sambat lookup table (2000–2099 BS).
        </div>
      </div>
    </section>
  );
}
