// components/BillingToggle.tsx
'use client';

import { useSyncExternalStore } from 'react';
import { getSnapshot, subscribe, setBilling } from '@/lib/pricingStore';

export default function BillingToggle() {
  const { billing } = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  return (
    <div
      role="radiogroup"
      aria-label="Billing cycle"
      className="inline-flex rounded-full border border-slate-200 bg-white p-1"
    >
      {(['monthly', 'annual'] as const).map((cycle) => {
        const active = billing === cycle;
        return (
          <button
            key={cycle}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setBilling(cycle)}
            className={`micro rounded-full px-4 py-2 text-sm font-medium transition ${
              active
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cycle === 'monthly' ? 'Monthly' : 'Annual · save 20%'}
          </button>
        );
      })}
    </div>
  );
}
