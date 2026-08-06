import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import chrome from "@/assets/collection-chrome.jpg";
import minimal from "@/assets/collection-minimal.jpg";
import bridal from "@/assets/collection-bridal.jpg";
import { SplitText } from "./motion-primitives";

const filters = ["All", "Minimal", "Luxury", "Wedding", "Chrome", "3D", "Editorial"] as const;
type Filter = (typeof filters)[number];

const pieces: { src: string; alt: string; tags: Filter[]; ratio: string }[] = [
  { src: g1, alt: "Matte espresso nails with a hairline gold stripe", tags: ["Editorial", "Luxury"], ratio: "aspect-[4/5]" },
  { src: minimal, alt: "Bare translucent short nails", tags: ["Minimal"], ratio: "aspect-[4/5]" },
  { src: g6, alt: "Rose-gold chrome nails with brush-stroke art", tags: ["Chrome", "Editorial"], ratio: "aspect-[7/5]" },
  { src: g5, alt: "Milky wedding nails with hand-painted florals", tags: ["Wedding", "Minimal"], ratio: "aspect-[4/5]" },
  { src: g3, alt: "Long ivory nails with sculpted pearl detail", tags: ["3D", "Luxury"], ratio: "aspect-[5/7]" },
  { src: chrome, alt: "Mirror chrome almond nails", tags: ["Chrome", "Luxury"], ratio: "aspect-[4/5]" },
  { src: g4, alt: "Deep burgundy glossy short nails", tags: ["Editorial", "Luxury"], ratio: "aspect-square" },
  { src: bridal, alt: "Bridal nails with pearl detail and tulle", tags: ["Wedding"], ratio: "aspect-[4/5]" },
  { src: g2, alt: "Champagne cat-eye gel nails", tags: ["Luxury", "Minimal"], ratio: "aspect-[10/9]" },
];

export function Gallery() {
  const [active, setActive] = useState<Filter>("All");
  const shown = active === "All" ? pieces : pieces.filter((p) => p.tags.includes(active));

  return (
    <section id="gallery" className="bg-sand/45 px-6 py-28 md:px-12 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 gap-6 border-t border-espresso/15 pt-8 lg:grid-cols-[auto_1fr] lg:gap-24">
          <p className="label-xs text-espresso/40">06 &nbsp;/&nbsp; Gallery</p>
          <SplitText
            text="An archive of finished work."
            className="max-w-2xl font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.01em]"
          />
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={`label-xs border-b pb-1 transition-colors duration-500 ${
                active === f
                  ? "border-espresso text-espresso"
                  : "border-transparent text-espresso/40 hover:text-espresso/75"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.figure
                key={p.src}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group break-inside-avoid overflow-hidden"
              >
                <div className={`overflow-hidden ${p.ratio}`}>
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    width={1000}
                    height={1250}
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                  />
                </div>
                <figcaption className="label-xs mt-3 text-espresso/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {p.tags.join(" / ")}
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
