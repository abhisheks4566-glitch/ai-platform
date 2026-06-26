// components/PricingMatrix.tsx
import { TIER_ORDER, TIERS } from '@/lib/pricingMatrix';
import PriceTag from './PriceTag';
import BillingToggle from './BillingToggle';
import CurrencySwitcher from './CurrencySwitcher';

export default function PricingMatrix() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-b border-ink-line/60 px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
              Regional deployment pricing
            </p>
            <h2
              id="pricing-heading"
              className="font-display text-3xl font-semibold text-slate-900 md:text-4xl"
            >
              Priced like infrastructure, not like software.
            </h2>
            <p className="mt-3 max-w-lg text-slate-600">
              Pick a throughput tier, then price it for the region you run in.
              Switching currency or billing cycle only updates the numbers,
              never the experience.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <BillingToggle />
            <CurrencySwitcher />
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TIER_ORDER.map((tierId) => {
            const tier = TIERS[tierId];
            return (
              <article
                key={tier.id}
                className={`relative flex flex-col rounded-3xl border border-slate-200 bg-white p-7 transition duration-200 hover:shadow-soft ${
                  tier.highlighted ? 'ring-1 ring-blue-100' : ''
                }`}
              >
                {tier.highlighted ? (
                  <span className="absolute right-5 top-5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">
                    Popular
                  </span>
                ) : null}

                <span className="font-mono text-xs tracking-[0.1em] text-slate-500">
                  {tier.nodeId}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                  {tier.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{tier.tagline}</p>

                <div className="mt-6">
                  <PriceTag tierId={tier.id} />
                </div>

                <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-blue-700">
                  {tier.throughput}
                </p>

                <ul role="list" className="mt-6 flex flex-col gap-3 text-sm text-slate-600">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-1 h-2 w-2 flex-none rounded-full bg-blue-600" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#top"
                  className={`micro mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-center text-sm font-semibold transition ${
                    tier.highlighted
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'border border-slate-200 text-slate-900 hover:border-blue-600 hover:text-blue-600'
                  }`}
                >
                  Deploy {tier.name}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
