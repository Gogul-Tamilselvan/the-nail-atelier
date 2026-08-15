import { Reveal } from "./motion-primitives";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const stories = [
  {
    quote: "It wasn’t just a manicure. It felt like an experience.",
    name: "Sarah A.",
    detail: "Gel Art, third year as a client",
  },
  {
    quote:
      "I’ve had my nails done in four cities. This is the only place that asks what my week looks like before choosing a shape.",
    name: "Noor H.",
    detail: "Japanese Gel",
  },
  {
    quote: "My wedding set outlasted the honeymoon and every photograph of it.",
    name: "Camille R.",
    detail: "Bridal Collection",
  },
];

export function Testimonials() {
  return (
    <section className="px-6 py-28 md:px-12 lg:py-40">
      <div className="mx-auto max-w-[1200px]">
        <p className="label-xs border-t border-espresso/15 pt-8 text-espresso/40">
          07 &nbsp;/&nbsp; Client Stories
        </p>

        <div className="mt-16 lg:mt-28">
          <Carousel className="w-full max-w-4xl mx-auto" opts={{ loop: true }}>
            <CarouselContent>
              {stories.map((s, i) => (
                <CarouselItem key={s.name}>
                  <Reveal delay={0.1}>
                    <figure className="mx-auto max-w-3xl text-center pb-8 pt-4">
                      <p className="label-xs text-champagne">★★★★★</p>
                      <blockquote className="mt-8 font-display text-[clamp(1.8rem,4.4vw,3.4rem)] leading-[1.12] tracking-[-0.01em] text-balance">
                        &ldquo;{s.quote}&rdquo;
                      </blockquote>
                      <figcaption className="mt-10">
                        <span className="mx-auto block h-px w-16 rose-rule" />
                        <span className="label-xs mt-6 block text-espresso/55">{s.name}</span>
                        <span className="mt-2 block text-[0.8rem] text-espresso/40">
                          {s.detail}
                        </span>
                      </figcaption>
                    </figure>
                  </Reveal>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex text-espresso border-espresso/20 hover:bg-espresso hover:text-ivory" />
            <CarouselNext className="hidden md:flex text-espresso border-espresso/20 hover:bg-espresso hover:text-ivory" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
