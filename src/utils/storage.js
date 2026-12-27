import { DEFAULT_INPUTS } from './calculations';

const STATE_KEY = 'kashtbhanjan-calculator-state';
const HISTORY_KEY = 'kashtbhanjan-calculation-history';
const HISTORY_LIMIT = 50;

export function loadCalculatorState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_INPUTS, ...parsed };
  } catch {
    return null;
  }
}

export function saveCalculatorState(inputs) {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(inputs));
  } catch {
    return false;
  }
  return true;
}

export function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(history) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, HISTORY_LIMIT)));
  } catch {
    return false;
  }
  return true;
}

export function createCalculationRecord(name, inputs, costs, shopPrice) {
  const id = typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  return {
    id,
    name: name.trim() || 'Untitled calculation',
    savedAt: new Date().toISOString(),
    inputs,
    costs,
    shopPrice: shopPrice !== '' && Number(shopPrice) > 0 ? Number(shopPrice) : null
  };
}
