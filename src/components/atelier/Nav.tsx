import { useEffect, useState } from "react";

const links = [
  { label: "Collections", href: "#collections" },
  { label: "Services", href: "#services" },
  { label: "Atelier", href: "#atelier" },
  { label: "Artists", href: "#artists" },
  { label: "Gallery", href: "#gallery" },
];

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-700 ${
        solid ? "bg-ivory/85 backdrop-blur-xl" : ""
      }`}
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center gap-6 px-6 py-6 md:grid-cols-3 md:px-12">
        <a href="#top" className="min-w-0">
          <span className="block font-display text-xl leading-none tracking-[0.2em] uppercase">
            Lacque
          </span>
          <span className="label-xs mt-1 block text-espresso/45">Nail Atelier</span>
        </a>

        <nav className="hidden justify-center gap-10 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="label-xs text-espresso/60 transition-colors duration-300 hover:text-espresso"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-6">
          <a
            href="#booking"
            className="label-xs hidden border-b border-espresso/30 pb-1 transition-colors duration-300 hover:border-espresso md:inline-block"
          >
            Book
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="label-xs md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-espresso/10 bg-ivory px-6 pb-8 md:hidden">
          <nav className="flex flex-col gap-5 pt-6">
            {[...links, { label: "Book an appointment", href: "#booking" }].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
