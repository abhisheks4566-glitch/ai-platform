// components/Header.tsx
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-shell items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 micro">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden="true" />
          Pipelyne
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
          <a className="micro transition hover:text-slate-900" href="#modules">Platform</a>
          <a className="micro transition hover:text-slate-900" href="#pricing">Pricing</a>
          <a className="micro transition hover:text-slate-900" href="#proof">Customers</a>
        </nav>

        <a
          href="#pricing"
          className="micro rounded-full border border-blue-100 bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Start free trial
        </a>
      </div>
    </header>
  );
}
