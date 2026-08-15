import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MagneticLink } from "./MagneticLink";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center px-6 pt-32 pb-20 md:px-12 overflow-hidden"
    >
      {/* Full Width Background Image */}
      <motion.div
        className="absolute inset-0 -z-10"
        {...(reduced ? {} : { initial: { scale: 1.1 }, animate: { scale: 1 } })}
        transition={{ duration: 2, ease: EASE }}
      >
        <img
          src="/hero.webp"
          alt="Nail Atelier Hero"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/40" />
      </motion.div>

      <div className="relative z-10 max-w-4xl text-center text-ivory">
        <motion.p
          className="label-xs text-ivory/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Est. 2014 &nbsp;/&nbsp; Nail Couture Atelier
        </motion.p>

        <h1 className="mt-8 font-display text-[clamp(3.2rem,10vw,7.5rem)] leading-[0.9] tracking-[-0.02em]">
          {["Nail Art,", "Redefined."].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                {...(reduced ? {} : { initial: { y: "110%" } })}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, delay: 0.6 + i * 0.12, ease: EASE }}
              >
                {i === 1 ? <em className="not-italic text-ivory/80">{line}</em> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mx-auto mt-10 max-w-md text-[0.95rem] leading-relaxed text-ivory/80"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1, ease: EASE }}
        >
          Every manicure is crafted like a wearable masterpiece — by hand, in a quiet
          studio, for one client at a time.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <MagneticLink href="#booking" variant="light">Book Experience</MagneticLink>
          <a
            href="#gallery"
            className="label-xs border-b border-ivory/40 pb-1 text-ivory/90 transition-colors duration-500 hover:border-ivory hover:text-ivory"
          >
            View the gallery
          </a>
        </motion.div>
      </div>

      <motion.p
        className="label-xs absolute bottom-12 left-1/2 -translate-x-1/2 text-ivory/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        Scroll
      </motion.p>
    </section>
  );
}
