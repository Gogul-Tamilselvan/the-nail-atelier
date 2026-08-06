import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import heroHand from "@/assets/hero-hand.jpg";
import { MagneticLink } from "./MagneticLink";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        if (reduced || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width - 0.5) * -34);
        py.set(((e.clientY - r.top) / r.height - 0.5) * -24);
      }}
      className="relative grid min-h-screen grid-cols-1 items-center gap-14 px-6 pt-32 pb-20 md:px-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:pt-24 lg:pb-0"
    >
      <div className="max-w-xl lg:pb-10">
        <motion.p
          className="label-xs text-espresso/45"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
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
                transition={{ duration: 1.2, delay: 1.6 + i * 0.12, ease: EASE }}
              >
                {i === 1 ? <em className="not-italic text-espresso/70">{line}</em> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-10 max-w-sm text-[0.95rem] leading-relaxed text-espresso/65"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 2, ease: EASE }}
        >
          Every manicure is crafted like a wearable masterpiece — by hand, in a quiet
          studio, for one client at a time.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-wrap items-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
        >
          <MagneticLink href="#booking">Book Experience</MagneticLink>
          <a
            href="#gallery"
            className="label-xs border-b border-espresso/25 pb-1 text-espresso/70 transition-colors duration-500 hover:border-espresso hover:text-espresso"
          >
            View the gallery
          </a>
        </motion.div>
      </div>

      <div className="relative lg:h-screen lg:py-16">
        <motion.div
          className="relative h-[68vh] overflow-hidden lg:h-full"
          {...(reduced ? {} : { initial: { clipPath: "inset(100% 0 0 0)" } })}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.6, delay: 1.5, ease: EASE }}
        >
          <motion.img
            src={heroHand}
            alt="Close-up of a hand with champagne-nude almond nails resting on marble"
            width={1104}
            height={1408}
            className="h-full w-full scale-110 object-cover"
            {...(reduced ? {} : { style: { x: sx, y: sy } })}
          />
        </motion.div>
        <motion.p
          className="label-xs absolute -left-1 bottom-4 hidden text-espresso/40 lg:block"
          style={{ writingMode: "vertical-rl" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.4 }}
        >
          Scroll
        </motion.p>
      </div>
    </section>
  );
}
