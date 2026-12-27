import { Calculator, Menu, X } from 'lucide-react';

export default function Header({ menuOpen, onToggleMenu }) {
  return (
    <header className="sticky top-0 z-40 border-b border-navy-800 bg-navy-900/95 text-white backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-1.5 px-2 py-1.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-gold-500 text-navy-950">
            <Calculator className="h-3 w-3" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-[11px] font-bold leading-tight">Kashtbhanjan Bags</h1>
            <p className="truncate text-[9px] text-navy-200">Cost Calculator</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleMenu}
          className="flex h-6 w-6 items-center justify-center rounded bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-1 focus:ring-gold-400"
          aria-label="Menu"
        >
          {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
