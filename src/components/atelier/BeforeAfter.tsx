import { useCallback, useEffect, useRef, useState } from "react";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";
import { Reveal, SplitText } from "./motion-primitives";

export function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(52);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  useEffect(() => {
    const onUp = () => {
      dragging.current = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      setFromClientX(e.clientX);
    };
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointermove", onMove);
    };
  }, [setFromClientX]);

  return (
    <section className="px-6 py-28 md:px-12 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 gap-6 border-t border-espresso/15 pt-8 lg:grid-cols-[auto_1fr] lg:gap-24">
          <p className="label-xs text-espresso/40">05 &nbsp;/&nbsp; Transformation</p>
          <SplitText
            text="Drag to see the difference."
            className="max-w-2xl font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.01em]"
          />
        </div>

        <Reveal className="mt-14 lg:mt-24">
          <div
            ref={ref}
            className="relative aspect-[16/11] w-full cursor-ew-resize overflow-hidden select-none"
            onPointerDown={(e) => {
              dragging.current = true;
              setFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse" && !dragging.current) setFromClientX(e.clientX);
            }}
          >
            <img
              src={after}
              alt="Hand after the manicure, with long champagne almond nails"
              width={1504}
              height={1104}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img
                src={before}
                alt="Hand before the manicure, with bare natural nails"
                width={1504}
                height={1104}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-ivory/90"
              style={{ left: `${pos}%` }}
            >
              <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-espresso">
                <span className="text-xs tracking-[0.2em]">&#8592;&#8594;</span>
              </span>
            </div>

            <span className="label-xs absolute top-5 left-5 text-ivory/85 mix-blend-difference">
              Before
            </span>
            <span className="label-xs absolute top-5 right-5 text-ivory/85 mix-blend-difference">
              After
            </span>
          </div>
          <label className="mt-6 block max-w-xs sm:hidden">
            <span className="label-xs text-espresso/45">Reveal</span>
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              className="mt-3 w-full accent-espresso"
            />
          </label>
        </Reveal>
      </div>
    </section>
  );
}
