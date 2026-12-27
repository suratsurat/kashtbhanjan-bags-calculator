import { Copy, IndianRupee, RotateCcw, Save, Share2 } from 'lucide-react';
import { RUNNER_TYPES, formatINR } from '../utils/calculations';

function val(v) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : 0;
}

function pvcLabel(prefix, inputs) {
  const i1 = val(inputs[`${prefix}Input1`]);
  const i2 = val(inputs[`${prefix}Input2`]);
  const th = val(inputs[`${prefix}Thickness`]);
  const name = prefix === 'pvc1' ? 'PVC1' : prefix === 'pvc2' ? 'PVC2' : 'PVC';
  return `${name} (${i1}×${i2}-${th}MM)`;
}

function nonWovenLabel(inputs) {
  const i1 = val(inputs.nonWovenInput1);
  const i2 = val(inputs.nonWovenInput2);
  const th = val(inputs.nonWovenThickness);
  return `Non-Woven (${i1}×${i2}-${th}GSM)`;
}

function chainLabel(inputs) {
  const v = val(inputs.chainInput);
  return `Chain (${v} inch)`;
}

function pipingLabel(inputs) {
  const v = val(inputs.pipingInput);
  return `Piping (${v} inch)`;
}

function runnerLabel(inputs) {
  const type = RUNNER_TYPES[inputs.runnerType]?.label ?? inputs.runnerType;
  const qty = Number(inputs.runnerQuantity) === 2 ? 2 : 1;
  return `Runner (${type}-${qty})`;
}

export default function CostSummary({
  costs, inputs = {},
  bagName, onBagNameChange,
  shopPrice, onShopPriceChange,
  onSave, onCopy, onShare, onReset,
}) {
  const rows = [];
  if (costs.bagType === 'plastic') {
    rows.push([pvcLabel('pvc1', inputs), costs.pvc1Cost]);
    rows.push([pvcLabel('pvc2', inputs), costs.pvc2Cost]);
  } else {
    rows.push([pvcLabel('pvc', inputs), costs.pvcCost]);
    rows.push([nonWovenLabel(inputs), costs.nonWovenCost]);
  }
  rows.push(
    [chainLabel(inputs), costs.chainCost],
    [pipingLabel(inputs), costs.pipingCost],
    [runnerLabel(inputs), costs.runnerCost],
    ['Labour', costs.labourCost]
  );
  if (costs.printIncluded) rows.push(['Print', costs.printCost]);
  if (costs.printHandle)   rows.push(['Handle', costs.handleCost]);

  const profit = shopPrice !== '' && Number(shopPrice) > 0
    ? Number(shopPrice) - costs.total
    : null;

  return (
    <section className="overflow-hidden rounded-lg border border-navy-900 bg-navy-900 shadow-card">
      <div className="p-2 text-white">
        <div className="flex items-center gap-1.5">
          <div className="flex h-5 w-5 items-center justify-center rounded bg-gold-500 text-navy-950">
            <IndianRupee className="h-2.5 w-2.5" aria-hidden="true" />
          </div>
          <h2 className="text-xs font-bold">Final Cost</h2>
        </div>

        <div className="mt-2 space-y-1">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-1.5 text-[10px]">
              <span className="text-navy-100">{label}</span>
              <span className="font-semibold text-white">{formatINR(value)}</span>
            </div>
          ))}
        </div>

        <div className="mt-2 rounded bg-white/10 px-2 py-1.5">
          <p className="text-[9px] font-medium uppercase tracking-wide text-navy-200">Total Manufacturing Cost</p>
          <p className="mt-0.5 text-sm font-bold text-gold-300">{formatINR(costs.total)}</p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-white p-2 space-y-1.5">
        {/* Bag Name */}
        <div>
          <label htmlFor="bagName" className="block text-[10px] font-medium text-slate-700">
            Bag Name
          </label>
          <input
            id="bagName"
            name="bagName"
            type="text"
            value={bagName}
            onChange={(e) => onBagNameChange(e.target.value)}
            placeholder="e.g. 24 inch silk bag"
            className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 text-xs text-slate-900 outline-none transition focus:border-navy-600 focus:ring-1 focus:ring-navy-100"
          />
        </div>

        {/* Shop Owner Price */}
        <div>
          <label htmlFor="shopPrice" className="block text-[10px] font-medium text-slate-700">
            Shop Owner Price
          </label>
          <div className="mt-0.5 flex gap-1.5">
            <input
              id="shopPrice"
              name="shopPrice"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={shopPrice}
              onChange={(e) => onShopPriceChange(e.target.value)}
              placeholder="Selling price to shop owner"
              className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1.5 text-xs text-slate-900 outline-none transition focus:border-navy-600 focus:ring-1 focus:ring-navy-100"
            />
            <button
              type="button"
              onClick={() => onSave(bagName, shopPrice)}
              className="inline-flex shrink-0 items-center justify-center gap-1 rounded bg-gold-500 px-2 py-1.5 text-[10px] font-semibold text-navy-950 transition hover:bg-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-300"
            >
              <Save className="h-3 w-3" aria-hidden="true" />
              Save
            </button>
          </div>
          {profit !== null && (
            <div className="mt-1 flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <span className="text-[9px] font-medium text-slate-600">Profit</span>
              <span className={`text-xs font-bold ${profit >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                {formatINR(profit)}
              </span>
            </div>
          )}
        </div>

        {/* Copy / Share / Reset */}
        <div className="grid grid-cols-3 gap-1">
          <button
            type="button"
            onClick={() => onCopy(bagName, shopPrice)}
            className="inline-flex items-center justify-center gap-1 rounded border border-navy-200 bg-navy-50 px-1.5 py-1.5 text-[10px] font-semibold text-navy-900 transition hover:bg-navy-100 focus:outline-none focus:ring-1 focus:ring-navy-100"
          >
            <Copy className="h-3 w-3" aria-hidden="true" />
            Copy
          </button>
          <button
            type="button"
            onClick={() => onShare(bagName, shopPrice)}
            className="inline-flex items-center justify-center gap-1 rounded border border-navy-200 bg-navy-50 px-1.5 py-1.5 text-[10px] font-semibold text-navy-900 transition hover:bg-navy-100 focus:outline-none focus:ring-1 focus:ring-navy-100"
          >
            <Share2 className="h-3 w-3" aria-hidden="true" />
            Share
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-1 rounded border border-slate-300 bg-white px-1.5 py-1.5 text-[10px] font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-1 focus:ring-slate-200"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}
