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
        solid || open ? "bg-ivory/90 backdrop-blur-xl" : ""
      }`}
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center gap-6 px-6 py-6 md:grid-cols-3 md:px-12">
        <a href="#top" className="min-w-0">
          <img src="/logo.png" alt="The Nail Atelier Logo" className={`h-16 md:h-20 w-auto object-contain transition-all duration-700 ${!solid && !open ? 'brightness-0 invert' : ''}`} />
        </a>

        <nav className="hidden justify-center gap-10 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`label-xs transition-colors duration-300 ${
                solid || open ? "text-espresso/60 hover:text-espresso" : "text-ivory/80 hover:text-ivory"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-6">
          <a
            href="#booking"
            className={`label-xs hidden border-b pb-1 transition-colors duration-300 md:inline-block ${
              solid || open 
                ? "border-espresso/30 text-espresso hover:border-espresso" 
                : "border-ivory/40 text-ivory/90 hover:border-ivory hover:text-ivory"
            }`}
          >
            Book
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`label-xs md:hidden transition-colors duration-300 ${
              solid || open ? "text-espresso" : "text-ivory"
            }`}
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
