// lib/pricingStore.ts
//
// Deliberately NOT React state. This is a plain module-level store with a
// subscribe/notify pattern. Leaf components subscribe directly via
// useSyncExternalStore, which means React only re-renders the specific
// leaf that reads from the store — never the section/grid/parent around it.
// Toggling currency or billing therefore cannot trigger a parent reflow,
// because the parent never reads from this store at all.

import type { Currency, Billing } from './pricingMatrix';

export interface PricingState {
  currency: Currency;
  billing: Billing;
}

let state: PricingState = {
  currency: 'USD',
  billing: 'monthly',
};

const listeners = new Set<() => void>();

export function getSnapshot(): PricingState {
  return state;
}

export function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function emit() {
  listeners.forEach((cb) => cb());
}

export function setCurrency(next: Currency) {
  if (state.currency === next) return;
  state = { ...state, currency: next };
  emit();
}

export function setBilling(next: Billing) {
  if (state.billing === next) return;
  state = { ...state, billing: next };
  emit();
}
