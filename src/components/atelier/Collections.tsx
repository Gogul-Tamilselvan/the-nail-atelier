import bridal from "@/assets/collection-bridal.jpg";
import chrome from "@/assets/collection-chrome.jpg";
import minimal from "@/assets/collection-minimal.jpg";
import french from "@/assets/collection-french.jpg";
import { MaskImage, Reveal, SplitText } from "./motion-primitives";

const collections = [
  {
    n: "01",
    name: "Bridal",
    note: "Sheer milk, seed pearls, silk-soft finish",
    src: bridal,
  },
  { n: "02", name: "Chrome", note: "Mirror metal, liquid light, sculpted edge", src: chrome },
  { n: "03", name: "Minimal", note: "Bare gel, honest length, nothing extra", src: minimal },
  { n: "04", name: "Luxury French", note: "Hairline tip, hand-drawn, no template", src: french },
];

export function Collections() {
  return (
    <section id="collections" className="px-6 py-28 md:px-12 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-6 border-t border-espresso/15 pt-8 lg:grid-cols-[auto_1fr] lg:gap-24">
          <p className="label-xs text-espresso/40">01 &nbsp;/&nbsp; Collections</p>
          <SplitText
            text="Not categories. Collections."
            className="max-w-2xl font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.01em]"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {collections.map((c, i) => (
            <Reveal
              key={c.name}
              delay={i * 0.08}
              className={i % 2 === 1 ? "lg:mt-24" : undefined}
            >
              <a href="#booking" className="group block">
                <MaskImage
                  src={c.src}
                  alt={`${c.name} nail collection`}
                  width={1008}
                  height={1264}
                  className="aspect-[4/5]"
                  imgClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl tracking-[-0.01em]">{c.name}</h3>
                    <p className="mt-2 text-[0.8rem] leading-relaxed text-espresso/55">
                      {c.note}
                    </p>
                  </div>
                  <span className="label-xs shrink-0 text-espresso/35">{c.n}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
