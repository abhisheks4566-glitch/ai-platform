// components/CurrencySwitcher.tsx
'use client';

import { useSyncExternalStore } from 'react';
import { getSnapshot, subscribe, setCurrency } from '@/lib/pricingStore';
import { CURRENCY_ORDER, REGION_TARIFF } from '@/lib/pricingMatrix';

export default function CurrencySwitcher() {
  const { currency } = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  return (
    <label className="inline-flex items-center gap-2 text-sm text-slate-600">
      <span className="sr-only">Deployment region currency</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as typeof currency)}
        className="micro rounded-full border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900"
      >
        {CURRENCY_ORDER.map((code) => (
          <option key={code} value={code}>
            {REGION_TARIFF[code].symbol} {code}
          </option>
        ))}
      </select>
    </label>
  );
}
