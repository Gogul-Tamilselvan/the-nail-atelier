import interior from "@/assets/atelier-interior.jpg";
import { MaskImage, Reveal, SplitText } from "./motion-primitives";

const steps = [
  {
    n: "01",
    title: "Consultation",
    copy: "We talk about your hands, your week, and what you actually want to wear.",
  },
  {
    n: "02",
    title: "Design Selection",
    copy: "Shades laid on a marble tray, forms drawn to scale on paper before anything is applied.",
  },
  {
    n: "03",
    title: "Preparation",
    copy: "Dry manicure, cuticle work, and a nail plate readied so the finish lasts.",
  },
  {
    n: "04",
    title: "Precision Application",
    copy: "Thin layers, cured slowly, each stroke checked under magnification.",
  },
  {
    n: "05",
    title: "Luxury Finish",
    copy: "Top coat polished to a mirror, warm oil worked into the cuticle, hands massaged.",
  },
  {
    n: "06",
    title: "After Care",
    copy: "A small kit to take home and a note on when to come back — never sooner than needed.",
  },
];

export function Experience() {
  return (
    <section id="atelier" className="px-6 py-28 md:px-12 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 gap-6 border-t border-espresso/15 pt-8 lg:grid-cols-[auto_1fr] lg:gap-24">
          <p className="label-xs text-espresso/40">03 &nbsp;/&nbsp; The Experience</p>
          <SplitText
            text="Six movements, one appointment."
            className="max-w-2xl font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.01em]"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:mt-28 lg:grid-cols-[0.85fr_1fr] lg:gap-28">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <MaskImage
              src={interior}
              alt="Interior of the nail atelier with travertine counter and arched mirror"
              width={1504}
              height={1008}
              className="aspect-[4/5]"
            />
            <p className="mt-6 max-w-sm text-[0.9rem] leading-relaxed text-espresso/60">
              One chair, one artist, one client. The studio takes four appointments a day
              and no walk-ins.
            </p>
          </div>

          <ol className="relative">
            <div
              aria-hidden
              className="absolute top-2 bottom-2 left-0 w-px bg-espresso/12"
            />
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.05}>
                <li className="relative pl-10 pb-14 last:pb-0 md:pl-16">
                  <span
                    aria-hidden
                    className="absolute top-3 left-0 h-px w-6 bg-champagne md:w-10"
                  />
                  <p className="label-xs text-espresso/35">{s.n}</p>
                  <h3 className="mt-3 font-display text-3xl tracking-[-0.01em] md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-espresso/60">
                    {s.copy}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
