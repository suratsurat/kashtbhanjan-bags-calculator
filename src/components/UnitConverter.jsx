import { useState } from 'react';
import { ArrowRightLeft, X } from 'lucide-react';

export default function UnitConverter({ onClose }) {
  const [mode, setMode] = useState('inchToMeter');
  const [input, setInput] = useState('');

  const result = mode === 'inchToMeter'
    ? input === '' ? '' : (Number(input) * 0.0254).toFixed(4)
    : input === '' ? '' : (Number(input) / 0.0254).toFixed(4);

  const handleSwap = () => {
    setMode((prev) => prev === 'inchToMeter' ? 'meterToInch' : 'inchToMeter');
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center">
      <div className="w-full max-w-md rounded-t-2xl bg-white p-4 shadow-2xl sm:rounded-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-navy-900">Unit Converter</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-slate-700">
              {mode === 'inchToMeter' ? 'Inch' : 'Meter'}
            </span>
            <button
              type="button"
              onClick={handleSwap}
              className="rounded-lg p-1.5 text-navy-600 transition hover:bg-navy-100"
              aria-label="Swap units"
            >
              <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-sm font-medium text-slate-700">
              {mode === 'inchToMeter' ? 'Meter' : 'Inch'}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label htmlFor="converterInput" className="block text-xs font-medium text-slate-700">
              {mode === 'inchToMeter' ? 'Inches' : 'Meters'}
            </label>
            <input
              id="converterInput"
              type="number"
              inputMode="decimal"
              step="any"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="0"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-navy-600 focus:ring-2 focus:ring-navy-100"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700">
              {mode === 'inchToMeter' ? 'Meters' : 'Inches'}
            </label>
            <div className="mt-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-navy-900">
              {result || '0'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
