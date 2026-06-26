// components/PriceTag.tsx
'use client';

import { useSyncExternalStore } from 'react';
import { getSnapshot, subscribe } from '@/lib/pricingStore';
import { computePrice, type TierId } from '@/lib/pricingMatrix';

interface PriceTagProps {
  tierId: TierId;
}

/**
 * Subscribes directly to the external pricing store. React's render model
 * guarantees that a component subscribed via useSyncExternalStore re-renders
 * in isolation when the store notifies — no parent, sibling, or layout
 * wrapper above this leaf re-renders as a side effect. This is what makes
 * the currency/billing toggle "global re-render free" by construction,
 * rather than by convention.
 */
export default function PriceTag({ tierId }: PriceTagProps) {
  const { currency, billing } = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const price = computePrice(tierId, currency, billing);

  return (
    <span className="price-tag flex items-baseline gap-1 font-mono">
      <span className="text-2xl text-slate-900">{price.symbol}</span>
      <span className="text-4xl font-semibold text-slate-900">{price.amount}</span>
      <span className="text-sm text-slate-500">{price.suffix}</span>
    </span>
  );
}
