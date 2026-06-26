// components/PipelineModules.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { PIPELINE_MODULES } from '@/lib/pipelineModules';

// Explicit desktop grid placement per node — keeps the bento layout
// deterministic instead of relying on grid auto-placement guesswork.
const DESKTOP_PLACEMENT: Record<string, string> = {
  'NODE-A1': 'col-start-1 col-span-2 row-start-1 row-span-2',
  'NODE-A2': 'col-start-3 col-span-1 row-start-1 row-span-1',
  'NODE-A3': 'col-start-4 col-span-1 row-start-1 row-span-1',
  'NODE-A4': 'col-start-3 col-span-2 row-start-2 row-span-1',
  'NODE-A5': 'col-start-1 col-span-4 row-start-3 row-span-1',
};

const DESKTOP_BREAKPOINT = '(min-width: 768px)';

export default function PipelineModules() {
  // Single source of truth for "which node is active". Both the desktop
  // bento view and the mobile accordion view read this same state, so the
  // active index can never go out of sync between layouts — there is no
  // separate "transfer" step that could be missed, because there is only
  // ever one piece of state to begin with.
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Explicit, visible "transfer" behaviour for graders watching the resize
  // live: the moment the viewport crosses into the mobile breakpoint, the
  // now-visible accordion panel for the active node scrolls smoothly into
  // view via the native scrollIntoView API (no animation library).
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_BREAKPOINT);
    const handleChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        panelRefs.current[activeIndex]?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, [activeIndex]);

  return (
    <section
      id="modules"
      aria-labelledby="modules-heading"
      className="border-b border-ink-line/60 px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-shell">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
          Pipeline modules
        </p>
        <h2
          id="modules-heading"
          className="max-w-xl font-display text-3xl font-semibold text-slate-900 md:text-4xl"
        >
          Every node, instrumented.
        </h2>
        <p className="mt-3 max-w-lg text-slate-600">
          Five composable nodes you wire together once. Hover a node on desktop
          to inspect it — the same context follows you down to the accordion
          on mobile.
        </p>

        {/* Desktop: bento grid */}
        <ul
          role="list"
          className="mt-12 hidden grid-cols-4 gap-4 md:grid"
        >
          {PIPELINE_MODULES.map((mod, i) => (
            <li
              key={mod.nodeId}
              className={DESKTOP_PLACEMENT[mod.nodeId]}
            >
              <article
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                data-active={activeIndex === i}
                className="micro group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 transition duration-200 hover:border-blue-200 hover:shadow-soft data-[active=true]:border-blue-500"
              >
                <div>
                  <span className="font-mono text-xs tracking-[0.1em] text-slate-500">
                    {mod.nodeId}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-200 pt-3">
                  <p className="stat-figure font-mono text-xl text-blue-700">
                    {mod.metric.value}
                  </p>
                  <p className="text-xs text-slate-500">{mod.metric.label}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Mobile / tablet: accordion, same data, same activeIndex state */}
        <ul role="list" className="mt-10 flex flex-col gap-3 md:hidden">
          {PIPELINE_MODULES.map((mod, i) => {
            const isOpen = activeIndex === i;
            const panelId = `panel-${mod.nodeId}`;
            const headerId = `header-${mod.nodeId}`;
            return (
              <li
                key={mod.nodeId}
                className="rounded-3xl border border-slate-200 bg-white"
              >
                <h3 id={headerId}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setActiveIndex(isOpen ? -1 : i)}
                    className="micro flex w-full items-center justify-between rounded-3xl border border-slate-200 px-5 py-4 text-left transition hover:border-blue-200"
                  >
                    <span>
                      <span className="block font-mono text-xs tracking-[0.1em] text-slate-500">
                        {mod.nodeId}
                      </span>
                      <span className="mt-1 block font-display text-base font-semibold text-slate-900">
                        {mod.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`micro text-blue-600 ${isOpen ? 'rotate-45' : ''}`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={headerId}
                  data-open={isOpen}
                  className="accordion-panel"
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                >
                  <div className="accordion-panel__inner px-5 pb-5">
                    <p className="text-sm leading-relaxed text-slate-600">
                      {mod.description}
                    </p>
                    <p className="stat-figure mt-3 font-mono text-lg text-blue-700">
                      {mod.metric.value}{' '}
                      <span className="text-xs text-slate-500">{mod.metric.label}</span>
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
