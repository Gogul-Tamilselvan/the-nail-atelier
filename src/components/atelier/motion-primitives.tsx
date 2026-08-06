import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";


const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number | undefined;
  y?: number | undefined;
  className?: string | undefined;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const anim = reduced
    ? {}
    : {
        initial: { opacity: 0, y },
        animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y },
      };

  return (
    <motion.div
      ref={ref}
      className={className ?? ""}
      {...anim}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}


/** Word-by-word display heading reveal. */
export function SplitText({
  text,
  className,
  delay = 0,
  as: Tag = "h2",
}: {
  text: string;
  className?: string | undefined;
  delay?: number | undefined;
  as?: "h1" | "h2" | "h3" | "p" | undefined;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // The words sit inside overflow-hidden masks, so their own intersection rect
  // is empty while hidden. Observe the heading itself instead.
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const words = text.split(" ");

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            {...(reduced
              ? {}
              : { initial: { y: "110%" }, animate: inView ? { y: "0%" } : { y: "110%" } })}
            transition={{ duration: 1, delay: delay + i * 0.06, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );

}

/** Image inside a mask that wipes open as it scrolls into view. */
export function MaskImage({
  src,
  alt,
  className,
  imgClassName,
  width,
  height,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string | undefined;
  imgClassName?: string | undefined;
  width?: number | undefined;
  height?: number | undefined;
  eager?: boolean | undefined;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // A closed clip-path empties the element's own intersection rect, so observe an
  // unclipped wrapper — and open regardless shortly after mount as a safety net.
  const seen = useInView(ref, { once: true, amount: 0.1 });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 900);
    return () => clearTimeout(t);
  }, []);
  const inView = seen || ready;


  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        className="h-full w-full overflow-hidden"
        {...(reduced
          ? {}
          : {
              initial: { clipPath: "inset(0 0 100% 0)" },
              animate: {
                clipPath: inView ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
              },
            })}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <motion.img
          src={src}
          alt={alt}
          width={width ?? 1200}
          height={height ?? 1500}
          loading={eager ? "eager" : "lazy"}
          className={`h-full w-full object-cover ${imgClassName ?? ""}`}
          {...(reduced
            ? {}
            : { initial: { scale: 1.16 }, animate: { scale: inView ? 1 : 1.16 } })}
          transition={{ duration: 1.8, ease: EASE }}
        />
      </motion.div>
    </div>
  );
}


