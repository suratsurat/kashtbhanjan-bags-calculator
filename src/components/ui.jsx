import { forwardRef, useEffect, useRef, useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { sanitizeNumberInput } from '../utils/calculations';

export function SectionCard({ title, icon: Icon, tooltip, titleExtra, children }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const popRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return undefined;
    function handleClick(e) {
      if (
        btnRef.current && !btnRef.current.contains(e.target) &&
        popRef.current && !popRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-2 shadow-card">
      <div className="mb-1.5 flex items-center gap-1.5">
        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-navy-900 text-gold-400">
          {Icon ? <Icon className="h-2.5 w-2.5" aria-hidden="true" /> : null}
        </div>
        <h2 className="text-xs font-semibold text-navy-900">{title}</h2>
        {titleExtra ?? null}
        <div className="flex-1" />
        {tooltip ? (
          <div className="relative">
            <button
              ref={btnRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex items-center justify-center rounded p-0.5 text-slate-400 transition hover:text-navy-700 focus:outline-none focus:ring-1 focus:ring-navy-200"
              aria-label="Show formula"
            >
              <Info className="h-3 w-3" />
            </button>
            {open && (
              <div
                ref={popRef}
                className="
                  fixed left-1/2 top-1/2 z-50 w-64 -translate-x-1/2 -translate-y-1/2
                  sm:absolute sm:left-auto sm:right-0 sm:top-6 sm:translate-x-0 sm:translate-y-0 sm:w-56
                  rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-xl
                "
              >
                <p className="whitespace-pre-line text-[10px] leading-relaxed text-slate-700">{tooltip}</p>
              </div>
            )}
          </div>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export const NumberField = forwardRef(function NumberField({ id, label, value, onChange, placeholder = '0', helper, suffix, onAutoTab }, ref) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-[10px] font-medium text-slate-700">
        {label}
      </label>
      <div className="relative mt-0.5">
        <input
          ref={ref}
          id={id}
          name={id}
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={value}
          onChange={(event) => {
            const next = sanitizeNumberInput(event.target.value);
            onChange(next);
            // Auto-tab: move focus when exactly one digit has been entered
            if (onAutoTab && next.length === 2 && !next.includes('.')) {
              onAutoTab();
            }
          }}
          placeholder={placeholder}
          className={`w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-900 outline-none transition focus:border-navy-600 focus:ring-1 focus:ring-navy-100 ${suffix ? 'pr-8' : ''}`}
        />
        {suffix ? (
          <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-[9px] text-slate-400">
            {suffix}
          </span>
        ) : null}
      </div>
      {helper ? <p className="mt-0.5 text-[9px] text-slate-500">{helper}</p> : null}
    </div>
  );
});

export function SelectField({ id, label, value, onChange, options, helper }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const stringValue = value === undefined || value === null ? '' : String(value);
  const selectedLabel = options.find((o) => String(o.value) === stringValue)?.label ?? stringValue;

  // Close on outside click
  useEffect(() => {
    if (!open) return undefined;
    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  return (
    <div className="min-w-0" ref={containerRef}>
      <label htmlFor={id} className="block text-[10px] font-medium text-slate-700">
        {label}
      </label>

      {/* Hidden native select for form semantics / accessibility */}
      <select
        id={id}
        name={id}
        value={stringValue}
        onChange={(e) => onChange(e.target.value)}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      >
        {options.map((option) => (
          <option key={String(option.value)} value={String(option.value)}>
            {option.label}
          </option>
        ))}
      </select>

      {/* Custom trigger */}
      <div className="relative mt-0.5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-1 rounded border border-slate-300 bg-white px-2 py-1.5 text-left text-xs text-slate-900 outline-none transition focus:border-navy-600 focus:ring-1 focus:ring-navy-100"
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <span className="truncate">{selectedLabel}</span>
          <ChevronDown
            className={`h-3 w-3 shrink-0 text-slate-400 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {open && (
          <ul
            role="listbox"
            className="absolute left-0 top-full z-40 mt-0.5 max-h-48 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-xl"
          >
            {options.map((option) => {
              const isSelected = String(option.value) === stringValue;
              return (
                <li
                  key={String(option.value)}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(String(option.value));
                    setOpen(false);
                  }}
                  className={`cursor-pointer px-2.5 py-1.5 text-xs transition
                    ${isSelected
                      ? 'bg-navy-900 font-semibold text-gold-300'
                      : 'text-slate-800 hover:bg-navy-50 hover:text-navy-900'
                    }`}
                >
                  {option.label}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {helper ? <p className="mt-0.5 text-[9px] text-slate-500">{helper}</p> : null}
    </div>
  );
}
