// components/Hero.tsx
import PipelineGraphic from './PipelineGraphic';

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-slate-200 bg-white px-6 pt-16 pb-20 md:pt-24 md:pb-28"
    >
      <div className="mx-auto grid max-w-shell items-center gap-12 md:grid-cols-2">
        <div>
          <p
            data-step="0"
            className="enter-step mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-slate-500"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
            Status: pipelines automating
          </p>

          <h1
            id="hero-heading"
            data-step="1"
            className="enter-step font-display text-4xl font-semibold leading-[1.05] text-slate-900 md:text-5xl"
          >
            Turn raw events into decisive action with simple, reliable pipelines.
          </h1>

          <p data-step="2" className="enter-step mt-5 max-w-xl text-base leading-relaxed text-slate-600">
            Pipelyne ingests, scores, and routes your event data in real time so
            you can move faster with complete visibility and minimal setup.
          </p>

          <div data-step="3" className="enter-step mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#pricing"
              className="micro rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Start free trial
            </a>
            <a
              href="#modules"
              className="micro rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-blue-600 hover:text-blue-600"
            >
              Explore platform
            </a>
          </div>

          <div data-step="4" className="enter-step mt-10 grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-slate-500">Throughput</dt>
              <dd className="stat-figure mt-2 font-display text-lg text-slate-900">14M / sec</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-slate-500">Uptime</dt>
              <dd className="stat-figure mt-2 font-display text-lg text-slate-900">99.99%</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-slate-500">Inference</dt>
              <dd className="stat-figure mt-2 font-display text-lg text-slate-900">&lt;40ms</dd>
            </div>
          </div>
        </div>

        <div className="enter-step flex justify-center md:justify-end" data-step="2">
          <div className="w-full max-w-[420px] rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-soft">
            <PipelineGraphic />
          </div>
        </div>
      </div>
    </section>
  );
}
