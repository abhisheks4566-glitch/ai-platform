// components/SocialProof.tsx
const LOGOS = ['Northwind Data', 'Aurora Logistics', 'Brightfield Labs', 'Vantage Retail', 'Solace Health'];

const TESTIMONIALS = [
  {
    quote:
      'We replaced four cron jobs and a flaky queue with one pipeline. Incident pages about stale data stopped within a week.',
    name: 'Priya Nandakumar',
    role: 'Head of Data Platform, Northwind Data',
  },
  {
    quote:
      'The lineage graph is what sold our compliance team. Every field has a paper trail now, automatically.',
    name: 'Marco Albizu',
    role: 'VP Engineering, Brightfield Labs',
  },
  {
    quote:
      'Backpressure handling alone paid for the Scale tier. We stopped losing events during traffic spikes.',
    name: 'Hana Velez',
    role: 'Staff SRE, Vantage Retail',
  },
];

export default function SocialProof() {
  return (
    <section
      id="proof"
      aria-labelledby="proof-heading"
      className="border-b border-slate-200 bg-slate-50 px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-shell">
        <h2 id="proof-heading" className="sr-only">
          Trusted by data teams
        </h2>
        <p className="text-center text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
          Running production pipelines for
        </p>
        <ul
          role="list"
          className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-slate-500"
        >
          {LOGOS.map((logo) => (
            <li key={logo} className="font-display text-sm tracking-wide text-slate-700">
              {logo}
            </li>
          ))}
        </ul>

        <ul role="list" className="mt-16 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li
              key={t.name}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6"
            >
              <figure className="flex h-full flex-col">
                <blockquote className="text-sm leading-relaxed text-slate-900">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-xs text-slate-500">
                  <span className="block font-medium text-slate-700">{t.name}</span>
                  {t.role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
