// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="px-6 py-12">
      <div className="mx-auto flex max-w-shell flex-col gap-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <p className="text-slate-600">© {new Date().getFullYear()} Pipelyne. All pipelines automated responsibly.</p>
        <nav aria-label="Footer">
          <ul role="list" className="flex gap-6">
            <li><a className="micro transition hover:text-slate-900" href="#modules">Platform</a></li>
            <li><a className="micro transition hover:text-slate-900" href="#pricing">Pricing</a></li>
            <li><a className="micro transition hover:text-slate-900" href="#proof">Customers</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
