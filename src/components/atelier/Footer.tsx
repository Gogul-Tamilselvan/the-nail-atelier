export function Footer() {
  return (
    <footer className="bg-espresso px-6 pt-20 pb-10 text-ivory md:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 gap-14 border-t border-ivory/15 pt-14 md:grid-cols-4">
          <div>
            <p className="font-display text-2xl tracking-[0.2em] uppercase">Lacque</p>
            <p className="label-xs mt-2 text-ivory/40">Nail Atelier</p>
            <p className="mt-6 max-w-xs text-[0.85rem] leading-relaxed text-ivory/55">
              Handcrafted nail couture, one client at a time.
            </p>
          </div>

          <div>
            <p className="label-xs text-ivory/40">Visit</p>
            <address className="mt-5 space-y-1 text-[0.85rem] leading-relaxed text-ivory/65 not-italic">
              <span className="block">14 Rue Saint-Auguste</span>
              <span className="block">2nd Floor, Studio B</span>
              <span className="block">Paris</span>
            </address>
          </div>

          <div>
            <p className="label-xs text-ivory/40">Hours</p>
            <dl className="mt-5 space-y-2 text-[0.85rem] text-ivory/65">
              {[
                ["Tue – Fri", "10 — 19"],
                ["Saturday", "10 — 17"],
                ["Sun – Mon", "Closed"],
              ].map(([d, h]) => (
                <div key={d} className="flex justify-between gap-6">
                  <dt>{d}</dt>
                  <dd className="text-ivory/45">{h}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="label-xs text-ivory/40">Elsewhere</p>
            <ul className="mt-5 space-y-3 text-[0.85rem] text-ivory/65">
              {[
                ["Instagram", "https://instagram.com"],
                ["Pinterest", "https://pinterest.com"],
                ["studio@lacque.atelier", "mailto:studio@lacque.atelier"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="border-b border-transparent pb-0.5 transition-colors duration-500 hover:border-ivory/50 hover:text-ivory"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-6">
          <p className="label-xs text-ivory/30">
            &copy; {new Date().getFullYear()} Lacque Nail Atelier
          </p>
          <a href="#top" className="label-xs text-ivory/40 hover:text-ivory">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
