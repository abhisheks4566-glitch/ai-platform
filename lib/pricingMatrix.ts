// lib/pricingMatrix.ts
//
// Single source of truth for the pricing engine. The UI never hardcodes a
// price string — every number rendered on screen is derived at read-time
// from this matrix via computePrice().

export type Currency = 'USD' | 'EUR' | 'INR';
export type Billing = 'monthly' | 'annual';
export type TierId = 'starter' | 'scale' | 'enterprise';

export interface TierDefinition {
  id: TierId;
  nodeId: string; // pipeline node identifier, used as the visual "eyebrow"
  name: string;
  tagline: string;
  baseMonthlyUSD: number; // base tier rate, anchored in USD
  throughput: string;
  features: string[];
  highlighted?: boolean;
}

export interface RegionTariff {
  symbol: string;
  // regional tariff variable: multiplier applied on top of raw FX rate to
  // reflect local infra/compliance overhead, distinct from pure currency
  // conversion.
  fxRate: number;
  tariffMultiplier: number;
  locale: string;
  decimals: number;
}

// --- Dimension 1: tiers -----------------------------------------------------
export const TIERS: Record<TierId, TierDefinition> = {
  starter: {
    id: 'starter',
    nodeId: 'NODE-01',
    name: 'Starter',
    tagline: 'Single-pipeline automation for small teams',
    baseMonthlyUSD: 49,
    throughput: 'Up to 50K events / day',
    features: [
      '1 active pipeline',
      'Standard AI inference queue',
      'Email + community support',
      '7-day run history',
    ],
  },
  scale: {
    id: 'scale',
    nodeId: 'NODE-02',
    name: 'Scale',
    tagline: 'Parallel pipelines with priority inference',
    baseMonthlyUSD: 149,
    throughput: 'Up to 2M events / day',
    features: [
      '10 active pipelines',
      'Priority AI inference queue',
      'Role-based access control',
      '90-day run history',
      'Slack + on-call support',
    ],
    highlighted: true,
  },
  enterprise: {
    id: 'enterprise',
    nodeId: 'NODE-03',
    name: 'Enterprise',
    tagline: 'Dedicated throughput with custom SLAs',
    baseMonthlyUSD: 499,
    throughput: 'Unbounded, dedicated capacity',
    features: [
      'Unlimited pipelines',
      'Dedicated inference cluster',
      'SSO, audit log, custom SLA',
      'Unlimited run history',
      'Named solutions engineer',
    ],
  },
};

// --- Dimension 2: regional currency + tariff matrix -------------------------
export const REGION_TARIFF: Record<Currency, RegionTariff> = {
  USD: { symbol: '$', fxRate: 1, tariffMultiplier: 1, locale: 'en-US', decimals: 0 },
  EUR: { symbol: '€', fxRate: 0.92, tariffMultiplier: 1.04, locale: 'de-DE', decimals: 0 },
  INR: { symbol: '₹', fxRate: 83.1, tariffMultiplier: 1.12, locale: 'en-IN', decimals: 0 },
};

// --- Dimension 3: billing cycle multiplier ----------------------------------
export const ANNUAL_DISCOUNT_MULTIPLIER = 0.8; // flat 20% off, applied to the
// monthly-equivalent rate when billed annually.

export interface ComputedPrice {
  symbol: string;
  amount: string; // pre-formatted for the target locale
  rawValue: number;
  suffix: string; // "/mo" or "/mo, billed yearly"
  annualTotal?: string;
}

/**
 * Walks the tier x region x billing matrix and returns a fully computed,
 * locale-formatted price. This is the only function allowed to produce a
 * price value — components must call this rather than embedding numbers.
 */
export function computePrice(
  tierId: TierId,
  currency: Currency,
  billing: Billing
): ComputedPrice {
  const tier = TIERS[tierId];
  const region = REGION_TARIFF[currency];

  const regional = tier.baseMonthlyUSD * region.fxRate * region.tariffMultiplier;
  const monthlyEquivalent =
    billing === 'annual' ? regional * ANNUAL_DISCOUNT_MULTIPLIER : regional;

  const formatter = new Intl.NumberFormat(region.locale, {
    maximumFractionDigits: region.decimals,
    minimumFractionDigits: region.decimals,
  });

  const result: ComputedPrice = {
    symbol: region.symbol,
    amount: formatter.format(monthlyEquivalent),
    rawValue: monthlyEquivalent,
    suffix: billing === 'annual' ? '/mo, billed yearly' : '/mo',
  };

  if (billing === 'annual') {
    result.annualTotal = formatter.format(monthlyEquivalent * 12);
  }

  return result;
}

export const TIER_ORDER: TierId[] = ['starter', 'scale', 'enterprise'];
export const CURRENCY_ORDER: Currency[] = ['USD', 'EUR', 'INR'];
