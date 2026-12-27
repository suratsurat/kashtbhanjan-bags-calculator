import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import BagTypeSelector from './components/BagTypeSelector.jsx';
import PVC1Section from './components/PVC1Section.jsx';
import PVC2Section from './components/PVC2Section.jsx';
import PVCSection from './components/PVCSection.jsx';
import NonWovenSection from './components/NonWovenSection.jsx';
import ChainSection from './components/ChainSection.jsx';
import PipingSection from './components/PipingSection.jsx';
import RunnerSection from './components/RunnerSection.jsx';
import LabourSection from './components/LabourSection.jsx';
import { PrintCostSection, PrintHandleSection } from './components/PrintSection.jsx';
import CostSummary from './components/CostSummary.jsx';
import HistorySection from './components/HistorySection.jsx';
import InstallPrompt from './components/InstallPrompt.jsx';
import UnitConverter from './components/UnitConverter.jsx';
import OrderMessage from './components/OrderMessage.jsx';
import { DEFAULT_INPUTS, buildCostBreakdownText, calculateCosts } from './utils/calculations.js';
import {
  createCalculationRecord,
  loadHistory,
  saveCalculatorState,
  saveHistory
} from './utils/storage.js';

function toBreakdown(costs) {
  return {
    pvcCost: costs.pvcCost,
    chainCost: costs.chainCost,
    pipingCost: costs.pipingCost,
    runnerCost: costs.runnerCost,
    labourCost: costs.labourCost,
    total: costs.total
  };
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', 'true');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export default function App() {
  // Always start with defaults — a page refresh gives a clean slate
  const [inputs, setInputs] = useState(() => ({ ...DEFAULT_INPUTS }));
  const [history, setHistory] = useState(() => loadHistory());
  const [bagName, setBagName] = useState('');
  const [shopPrice, setShopPrice] = useState('');
  const [shopPriceManual, setShopPriceManual] = useState(false);
  const [toast, setToast] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showConverter, setShowConverter] = useState(false);
  const [showOrderMessage, setShowOrderMessage] = useState(false);

  const costs = useMemo(() => calculateCosts(inputs), [inputs]);

  // Auto-set shop price to total + 3 whenever total changes, unless user has overridden it
  useEffect(() => {
    if (!shopPriceManual) {
      setShopPrice(costs.total > 0 ? String((costs.total + 3).toFixed(2)) : '');
    }
  }, [costs.total, shopPriceManual]);

  // Persist form state while the user is on the page (for history load etc.)
  useEffect(() => {
    saveCalculatorState(inputs);
  }, [inputs]);

  // Warn before refresh / tab close
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  useEffect(() => {
    const handleOfflineReady = () => {
      setToast({ id: Date.now(), message: 'Offline ready — calculator works without internet' });
    };

    window.addEventListener('pwa:offline-ready', handleOfflineReady);
    return () => window.removeEventListener('pwa:offline-ready', handleOfflineReady);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const showToast = (message) => setToast({ id: Date.now(), message });

  const handleChange = (field, value) => {
    setInputs((previous) => ({ ...previous, [field]: value }));
  };

  const handleReset = () => {
    setInputs({ ...DEFAULT_INPUTS });
    setBagName('');
    setShopPrice('');
    setShopPriceManual(false);
    showToast('Calculator reset');
  };

  const handleSave = (name, shopPrice) => {
    const record = createCalculationRecord(name, inputs, toBreakdown(costs), shopPrice);
    setHistory((previous) => [record, ...previous]);
    showToast('Calculation saved');
  };

  const handleOpen = (record) => {
    setInputs({ ...DEFAULT_INPUTS, ...(record.inputs || {}) });
    setBagName(record.name === 'Untitled calculation' ? '' : record.name);
    setShopPrice(record.shopPrice ? String(record.shopPrice) : '');
    setShopPriceManual(!!record.shopPrice);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Loaded ${record.name}`);
  };

  const handleDelete = (id) => {
    setHistory((previous) => previous.filter((record) => record.id !== id));
    showToast('Calculation deleted');
  };

  const handleClear = () => {
    if (!window.confirm('Clear all saved calculations?')) return;
    setHistory([]);
    showToast('History cleared');
  };

  const handleCopy = async (bagName, shopPrice) => {
    try {
      await copyTextToClipboard(buildCostBreakdownText(costs, inputs, bagName, shopPrice));
      showToast('Result copied');
    } catch {
      showToast('Could not copy result');
    }
  };

  const handleShare = async (bagName, shopPrice) => {
    const text = buildCostBreakdownText(costs, inputs, bagName, shopPrice);

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Kashtbhanjan Bags Manufacturing Cost',
          text
        });
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') return;
      }
    }

    try {
      await copyTextToClipboard(text);
      showToast('Result copied');
    } catch {
      showToast('Could not copy result');
    }
  };

  return (
    <div className="min-h-screen">
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((prev) => !prev)} />

      {menuOpen && (
        <div className="fixed inset-x-0 top-10 z-30 border-b border-navy-800 bg-navy-900 px-2 py-2 shadow-lg">
          <button
            type="button"
            onClick={() => {
              setShowConverter(true);
              setMenuOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded bg-white/10 px-3 py-2 text-left text-white transition hover:bg-white/20"
          >
            <span className="text-xs font-medium">Unit Converter (Inch ↔ Meter)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShowOrderMessage(true);
              setMenuOpen(false);
            }}
            className="mt-1 flex w-full items-center gap-2 rounded bg-white/10 px-3 py-2 text-left text-white transition hover:bg-white/20"
          >
            <span className="text-xs font-medium">Order Message</span>
          </button>
        </div>
      )}

      {showConverter && <UnitConverter onClose={() => setShowConverter(false)} />}
      {showOrderMessage && <OrderMessage onClose={() => setShowOrderMessage(false)} />}

      <main className="mx-auto w-full max-w-6xl px-2 pb-2 pt-2">
        <div className="grid gap-2 lg:grid-cols-3">
          <div className="min-w-0 space-y-2 lg:col-span-2">
            <BagTypeSelector value={inputs.bagType} onChange={(value) => handleChange('bagType', value)} />

            {inputs.bagType === 'plastic' ? (
              <div className="grid gap-2 grid-cols-2">
                <PVC1Section values={inputs} onChange={handleChange} pvcCost={costs.pvc1Cost} />
                <PVC2Section values={inputs} onChange={handleChange} pvcCost={costs.pvc2Cost} />
              </div>
            ) : (
              <div className="grid gap-2 grid-cols-2">
                <PVCSection values={inputs} onChange={handleChange} pvcCost={costs.pvcCost} />
                <NonWovenSection values={inputs} onChange={handleChange} nonWovenCost={costs.nonWovenCost} />
              </div>
            )}

            <div className="grid gap-2 grid-cols-2">
              <ChainSection values={inputs} onChange={handleChange} costs={costs} />
              <PipingSection values={inputs} onChange={handleChange} pipingCost={costs.pipingCost} />
            </div>
            <div className="grid gap-2 grid-cols-2">
              <RunnerSection values={inputs} onChange={handleChange} costs={costs} />
              <LabourSection values={inputs} onChange={handleChange} labourCost={costs.labourCost} />
            </div>
            <div className="grid gap-2 grid-cols-2">
              <PrintCostSection values={inputs} onChange={handleChange} printCost={costs.printCost} />
              <PrintHandleSection values={inputs} onChange={handleChange} handleCost={costs.handleCost} />
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <CostSummary
              costs={costs}
              inputs={inputs}
              bagName={bagName}
              onBagNameChange={setBagName}
              shopPrice={shopPrice}
              onShopPriceChange={(v) => { setShopPrice(v); setShopPriceManual(true); }}
              onSave={handleSave}
              onCopy={handleCopy}
              onShare={handleShare}
              onReset={handleReset}
            />
          </div>
        </div>

        <div className="mt-2">
          <HistorySection
            history={history}
            onOpen={handleOpen}
            onDelete={handleDelete}
            onClear={handleClear}
          />
        </div>
      </main>

      {toast ? (
        <div
          className="fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 rounded-xl bg-navy-950 px-4 py-3 text-sm font-medium text-white shadow-2xl"
          role="status"
        >
          {toast.message}
        </div>
      ) : null}

      <InstallPrompt />
    </div>
  );
}
