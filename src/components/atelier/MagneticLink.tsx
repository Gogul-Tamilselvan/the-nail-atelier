import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

/** Anchor that leans toward the cursor. */
export function MagneticLink({
  children,
  href = "#booking",
  variant = "dark",
  className,
}: {
  children: ReactNode;
  href?: string | undefined;
  variant?: "dark" | "light" | "bare" | undefined;
  className?: string | undefined;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 15 });
  const sy = useSpring(y, { stiffness: 180, damping: 15 });

  const skins = {
    dark: "bg-espresso text-ivory hover:bg-charcoal",
    light: "bg-ivory text-espresso hover:bg-sand",
    bare: "border border-espresso/25 text-espresso hover:border-espresso/60",
  } as const;

  return (
    <motion.a
      ref={ref}
      href={href}
      {...(reduced ? {} : { style: { x: sx, y: sy } })}

      onPointerMove={(e) => {
        if (reduced || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`group label-xs inline-flex items-center gap-4 px-9 py-5 transition-colors duration-500 ${skins[variant]} ${className ?? ""}`}
    >
      <span>{children}</span>
      <span className="transition-transform duration-500 group-hover:translate-x-1.5">
        &rarr;
      </span>
    </motion.a>
  );
}
