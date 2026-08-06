import artist1 from "@/assets/artist-1.jpg";
import artist2 from "@/assets/artist-2.jpg";
import artist3 from "@/assets/artist-3.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import { MaskImage, Reveal, SplitText } from "./motion-primitives";

const artists = [
  {
    name: "Mika Arata",
    portrait: artist1,
    work: gallery1,
    specialty: "Japanese gel, freehand line work",
    years: "11 years",
    award: "Tokyo Nail Expo, Gold",
    instagram: "@mika.arata",
  },
  {
    name: "Amara Okonjo",
    portrait: artist2,
    work: gallery6,
    specialty: "Chrome, colour theory, editorial sets",
    years: "9 years",
    award: "Nailpro Cup, Finalist",
    instagram: "@amara.lacque",
  },
  {
    name: "Elise Marchand",
    portrait: artist3,
    work: gallery3,
    specialty: "Sculptural extensions, bridal",
    years: "14 years",
    award: "Paris Ongles, Jury Prize",
    instagram: "@elise.marchand",
  },
];

export function Artists() {
  return (
    <section id="artists" className="bg-espresso px-6 py-28 text-ivory md:px-12 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 gap-6 border-t border-ivory/20 pt-8 lg:grid-cols-[auto_1fr] lg:gap-24">
          <p className="label-xs text-ivory/40">04 &nbsp;/&nbsp; The Artists</p>
          <SplitText
            text="Hands that made a name for themselves."
            className="max-w-2xl font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.01em]"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-14 md:grid-cols-3 lg:mt-28 lg:gap-10">
          {artists.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.1}>
              <article className="group">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={a.portrait}
                    alt={`Portrait of ${a.name}`}
                    width={1008}
                    height={1408}
                    loading="lazy"
                    className="h-full w-full object-cover transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:opacity-0"
                  />

                  <img
                    src={a.work}
                    alt={`Work by ${a.name}`}
                    loading="lazy"
                    width={1000}
                    height={1300}
                    className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] object-cover opacity-0 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100"
                  />
                  <span className="label-xs absolute bottom-4 left-4 text-ivory/70 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                    Portfolio
                  </span>
                </div>

                <h3 className="mt-6 font-display text-3xl tracking-[-0.01em]">{a.name}</h3>
                <dl className="mt-5 space-y-3 border-t border-ivory/15 pt-5 text-[0.8rem] text-ivory/60">
                  {[
                    ["Specialty", a.specialty],
                    ["Experience", a.years],
                    ["Awards", a.award],
                    ["Instagram", a.instagram],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3">
                      <dt className="label-xs text-ivory/35">{k}</dt>
                      <dd className="min-w-0 leading-relaxed">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
