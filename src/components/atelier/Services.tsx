import manicure from "@/assets/service-manicure.jpg";
import gelArt from "@/assets/service-gel-art.jpg";
import japanese from "@/assets/service-japanese.jpg";
import sculpture from "@/assets/service-sculpture.jpg";
import bridal from "@/assets/service-bridal.jpg";
import pedicure from "@/assets/service-pedicure.jpg";
import { MaskImage, Reveal, SplitText } from "./motion-primitives";

const services = [
  {
    n: "01",
    name: "Luxury Manicure",
    copy: "A ninety-minute ritual: shaping, cuticle work, warm oil, and a finish polished to glass.",
    meta: "90 min / from €95",
    src: manicure,
    w: 1408,
    h: 1008,
  },
  {
    n: "02",
    name: "Gel Art",
    copy: "Freehand line work painted under magnification. No stickers, no stencils, no repeats.",
    meta: "120 min / from €140",
    src: gelArt,
    w: 1408,
    h: 1008,
  },
  {
    n: "03",
    name: "Japanese Gel",
    copy: "The gentlest structure in the atelier — breathable, feather-light, built to protect the natural nail.",
    meta: "105 min / from €125",
    src: japanese,
    w: 1408,
    h: 1008,
  },
  {
    n: "04",
    name: "Acrylic Sculpture",
    copy: "Extensions carved by hand into architectural forms. Wearable objects, closer to jewellery than polish.",
    meta: "150 min / from €180",
    src: sculpture,
    w: 1408,
    h: 1008,
  },
  {
    n: "05",
    name: "Bridal Nails",
    copy: "A private consultation, a trial set, and a final appointment timed to the morning of the day.",
    meta: "By appointment / from €240",
    src: bridal,
    w: 1408,
    h: 1008,
  },
  {
    n: "06",
    name: "Pedicure Ritual",
    copy: "Stone basin, mineral salt, eucalyptus. Slow, quiet, and finished in the same hand-polished lacquer.",
    meta: "75 min / from €110",
    src: pedicure,
    w: 1408,
    h: 1008,
  },
];

export function Services() {
  return (
    <section id="services" className="bg-sand/45 px-6 py-28 md:px-12 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 gap-6 border-t border-espresso/15 pt-8 lg:grid-cols-[auto_1fr] lg:gap-24">
          <p className="label-xs text-espresso/40">02 &nbsp;/&nbsp; Signature Services</p>
          <SplitText
            text="Six ways to be looked after."
            className="max-w-2xl font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.01em]"
          />
        </div>

        <div className="mt-20 lg:mt-32">
          {services.map((s, i) => (
            <div
              key={s.name}
              className="grid grid-cols-1 items-center gap-8 border-t border-espresso/12 py-12 lg:grid-cols-2 lg:gap-24 lg:py-20"
            >
              <MaskImage
                src={s.src}
                alt={s.name}
                width={s.w}
                height={s.h}
                className={`aspect-[4/3] ${i % 2 === 1 ? "lg:order-2" : ""}`}
              />
              <Reveal className={i % 2 === 1 ? "lg:order-1" : undefined}>
                <p className="label-xs text-espresso/35">{s.n}</p>
                <h3 className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] tracking-[-0.01em]">
                  {s.name}
                </h3>
                <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-espresso/65">
                  {s.copy}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-8">
                  <span className="label-xs text-espresso/45">{s.meta}</span>
                  <a
                    href="#booking"
                    className="label-xs border-b border-espresso/25 pb-1 transition-colors duration-500 hover:border-espresso"
                  >
                    Reserve
                  </a>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
