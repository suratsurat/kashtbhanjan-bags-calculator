import { Eye, History, Trash2 } from 'lucide-react';
import { formatINR } from '../utils/calculations';

function formatSavedDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Saved calculation';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export default function HistorySection({ history, onOpen, onDelete, onClear }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-2 shadow-card">
      <div className="mb-1.5 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <div className="flex h-5 w-5 items-center justify-center rounded bg-navy-900 text-gold-400">
            <History className="h-2.5 w-2.5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xs font-semibold text-navy-900">History</h2>
            <p className="text-[9px] text-slate-500">{history.length} saved calculation{history.length === 1 ? '' : 's'}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClear}
          disabled={history.length === 0}
          className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-1.5 py-1 text-[10px] font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-1 focus:ring-red-100"
        >
          <Trash2 className="h-3 w-3" aria-hidden="true" />
          Clear all
        </button>
      </div>

      {history.length === 0 ? (
        <div className="rounded border border-dashed border-slate-300 bg-slate-50 px-2 py-3 text-center">
          <History className="mx-auto h-5 w-5 text-slate-400" aria-hidden="true" />
          <p className="mt-1.5 text-[10px] font-medium text-slate-700">No saved calculations yet</p>
          <p className="mt-0.5 text-[9px] text-slate-500">Save a calculation to see it here.</p>
        </div>
      ) : (
        <div className="space-y-1.5">
          {history.map((record) => (
            <article key={record.id} className="rounded border border-slate-200 bg-white p-1.5">
              <div className="flex items-start justify-between gap-1.5">
                <div className="min-w-0">
                  <h3 className="truncate text-[10px] font-semibold text-navy-900">{record.name}</h3>
                  <p className="mt-0.5 text-[9px] text-slate-500">{formatSavedDate(record.savedAt)}</p>
                  {record.shopPrice && (
                    <p className="mt-0.5 text-[9px] text-slate-600">
                      Shop Price: <span className="font-semibold text-navy-800">{formatINR(record.shopPrice)}</span>
                    </p>
                  )}
                </div>
                <p className="shrink-0 text-[10px] font-bold text-navy-900">{formatINR(record.costs?.total)}</p>
              </div>
              <div className="mt-1.5 flex gap-1">
                <button
                  type="button"
                  onClick={() => onOpen(record)}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded bg-navy-900 px-1.5 py-1 text-[10px] font-semibold text-white transition hover:bg-navy-800 focus:outline-none focus:ring-1 focus:ring-navy-100"
                >
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  Open
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Delete "${record.name}"?`)) onDelete(record.id);
                  }}
                  aria-label={`Delete ${record.name}`}
                  className="inline-flex items-center justify-center rounded border border-red-200 bg-red-50 px-1.5 py-1 text-[10px] font-semibold text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-1 focus:ring-red-100"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
