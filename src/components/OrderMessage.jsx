import { useState } from 'react';
import { Copy, Share2, X } from 'lucide-react';

const BAG_TYPES = ['Normal', 'Box'];

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const el = document.createElement('textarea');
  el.value = text;
  el.style.position = 'fixed';
  el.style.opacity = '0';
  document.body.appendChild(el);
  el.select();
  document.execCommand('copy');
  document.body.removeChild(el);
}

function buildMessage(order) {
  const size = order.input1 && order.input2
    ? `${order.input1} × ${order.input2} inch`
    : order.input1 || order.input2 || '—';

  const lines = [
    '🛍️ *Kashtbhanjan Bags*',
    'Thank you for ordering from Kashtbhanjan Bags.',
    '',
    '*Your Order Details:*',
    `📦 Bag Name : ${order.bagName || '—'}`,
    `📐 Size : ${size}`,
    `🧺 Type : ${order.bagType || 'Normal'}`,
    `🔢 Quantity : ${order.quantity ? `${order.quantity} pc.` : '—'}`,
    `💰 Price : ₹${order.price || '—'}`,
    '',
    'We will process your order shortly.',
    'Thank you for your trust! 🙏',
  ];
  return lines.join('\n');
}

export default function OrderMessage({ onClose }) {
  const [order, setOrder] = useState({
    bagName: '',
    input1: '',
    input2: '',
    bagType: 'Box',
    quantity: '',
    price: '',
  });
  const [toast, setToast] = useState('');

  const set = (field, value) => setOrder((prev) => ({ ...prev, [field]: value }));

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const message = buildMessage(order);

  const handleCopy = async () => {
    try {
      await copyText(message);
      showToast('Copied!');
    } catch {
      showToast('Could not copy');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Kashtbhanjan Bags Order', text: message });
        return;
      } catch (e) {
        if (e?.name === 'AbortError') return;
      }
    }
    await handleCopy();
  };

  const inputCls = 'mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-900 outline-none transition focus:border-navy-600 focus:ring-1 focus:ring-navy-100';
  const labelCls = 'block text-[10px] font-medium text-slate-700';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Sheet — full screen on mobile, card on sm+ */}
      <div className="relative z-10 flex w-full flex-col bg-white shadow-2xl
        h-full sm:h-auto sm:max-h-[90vh] sm:max-w-sm sm:rounded-2xl overflow-hidden">

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between bg-navy-900 px-3 py-2.5 text-white">
          <h2 className="text-xs font-bold">Order Message</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded bg-white/10 transition hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {/* Form fields */}
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2">
              <label className={labelCls}>Bag Name</label>
              <input
                type="text"
                value={order.bagName}
                onChange={(e) => set('bagName', e.target.value)}
                placeholder="e.g. Silk bag"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Size – Input 1 (inch)</label>
              <input
                type="number"
                inputMode="decimal"
                value={order.input1}
                onChange={(e) => set('input1', e.target.value)}
                placeholder="e.g. 24"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Size – Input 2 (inch)</label>
              <input
                type="number"
                inputMode="decimal"
                value={order.input2}
                onChange={(e) => set('input2', e.target.value)}
                placeholder="e.g. 36"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Type</label>
              <div className="mt-0.5 flex gap-1.5">
                {BAG_TYPES.map((t) => {
                  const checked = order.bagType === t;
                  return (
                    <label
                      key={t}
                      className={`flex flex-1 cursor-pointer items-center gap-1.5 rounded border px-2 py-1.5 transition
                        ${checked ? 'border-navy-700 bg-navy-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'}`}
                    >
                      <input type="radio" name="orderBagType" value={t} checked={checked}
                        onChange={() => set('bagType', t)} className="sr-only" />
                      <span className={`flex h-3 w-3 shrink-0 items-center justify-center rounded-full border-2 transition
                        ${checked ? 'border-navy-900 bg-navy-900' : 'border-slate-400 bg-white'}`}>
                        {checked && <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />}
                      </span>
                      <span className="text-[10px] font-medium text-slate-900">{t}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className={labelCls}>Quantity</label>
              <input
                type="number"
                inputMode="numeric"
                value={order.quantity}
                onChange={(e) => set('quantity', e.target.value)}
                placeholder="e.g. 100"
                className={inputCls}
              />
            </div>

            <div className="col-span-2">
              <label className={labelCls}>Price (₹)</label>
              <input
                type="number"
                inputMode="decimal"
                value={order.price}
                onChange={(e) => set('price', e.target.value)}
                placeholder="e.g. 12.50"
                className={inputCls}
              />
            </div>
          </div>

          {/* Preview */}
          <div className="rounded-lg border border-navy-200 bg-navy-50 px-3 py-2.5">
            <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-wide text-navy-500">Preview</p>
            <pre className="whitespace-pre-wrap font-sans text-[11px] leading-relaxed text-navy-900">{message}</pre>
          </div>
        </div>

        {/* Actions — pinned at bottom */}
        <div className="shrink-0 grid grid-cols-2 gap-1.5 border-t border-slate-200 bg-white p-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded bg-navy-900 px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-navy-800 focus:outline-none focus:ring-1 focus:ring-navy-200"
          >
            <Copy className="h-3 w-3" />
            Copy
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-1.5 rounded bg-gold-500 px-3 py-2 text-[10px] font-semibold text-navy-950 transition hover:bg-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-300"
          >
            <Share2 className="h-3 w-3" />
            Share
          </button>
        </div>

        {toast && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 rounded-lg bg-navy-950 px-4 py-2 text-xs font-medium text-white shadow-lg">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
