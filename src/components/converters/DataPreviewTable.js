'use client';

export default function DataPreviewTable({
  headers = [],
  rows = [],
  title = 'Parsed Data Preview',
  maxRows = 20,
}) {
  if (!headers.length || !rows.length) return null;

  const visibleRows = rows.slice(0, maxRows);

  return (
    <div className="mt-5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {title} ({rows.length.toLocaleString()} {rows.length === 1 ? 'row' : 'rows'})
        </p>
        {rows.length > maxRows && (
          <p className="text-[11px] text-zinc-400">
            Showing first {maxRows} rows (full dataset included in download)
          </p>
        )}
      </div>

      <div className="max-h-80 overflow-auto rounded-xl border border-zinc-700 bg-zinc-950">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="sticky top-0 z-10 bg-zinc-900 text-[11px] font-bold uppercase tracking-wider text-zinc-300 shadow-sm">
            <tr>
              <th className="border-b border-zinc-700 px-3 py-2.5 text-zinc-500">#</th>
              {headers.map((header) => (
                <th
                  key={header}
                  className="whitespace-nowrap border-b border-zinc-700 px-3 py-2.5"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/80 text-zinc-200">
            {visibleRows.map((row, idx) => (
              <tr key={idx} className="transition hover:bg-zinc-900/70">
                <td className="px-3 py-2 font-mono text-[11px] text-zinc-500">{idx + 1}</td>
                {headers.map((header) => {
                  const rawVal = row[header] ?? '';
                  const strVal = String(rawVal);
                  const displayVal = strVal.length > 80 ? `${strVal.slice(0, 77)}...` : strVal;
                  return (
                    <td
                      key={`${idx}-${header}`}
                      title={strVal}
                      className="max-w-[240px] truncate whitespace-nowrap px-3 py-2"
                    >
                      {displayVal || <span className="text-zinc-600">-</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
