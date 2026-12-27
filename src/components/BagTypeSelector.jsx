import { BAG_TYPES } from '../utils/calculations';

export default function BagTypeSelector({ value, onChange }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 shadow-card">
      <div className="flex items-center gap-2">
        <h2 className="shrink-0 text-xs font-semibold text-navy-900">Bag Type</h2>
        <div className="flex flex-1 gap-1.5">
          {Object.entries(BAG_TYPES).map(([key, bag]) => {
            const checked = value === key;
            return (
              <label key={key} className="flex flex-1 cursor-pointer items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-2 py-1.5 transition hover:bg-slate-100">
                <input
                  type="radio"
                  name="bagType"
                  value={key}
                  checked={checked}
                  onChange={(e) => onChange(e.target.value)}
                  className="sr-only"
                />
                {/* Custom radio dot */}
                <span className={`flex h-3 w-3 shrink-0 items-center justify-center rounded-full border-2 transition ${checked ? 'border-navy-900 bg-navy-900' : 'border-slate-400 bg-white'}`}>
                  {checked && <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />}
                </span>
                <span className="text-[10px] font-medium text-slate-900">{bag.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    </section>
  );
}
