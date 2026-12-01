"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";

type Shape = { id: string; className: string; style: React.CSSProperties; depth: number; drift: number; rotate?: number };

const shadow = "0 40px 70px -30px rgba(21,22,23,0.55)";

// Glossy, light-from-top-left forms in the page's own greys. Kept to the empty right side; hidden on phones.
const shapes: Shape[] = [
  {
    id: "sphere",
    className: "right-[26%] top-[12%] size-36 rounded-full",
    style: { background: "radial-gradient(circle at 30% 28%, #ffffff 0%, #dfe2ea 26%, #8f93a1 62%, #44474a 100%)", boxShadow: shadow },
    depth: 22,
    drift: -140,
  },
  {
    id: "cube",
    className: "right-[6%] top-[18%] size-28 rounded-[28px]",
    style: { background: "linear-gradient(145deg, #ffffff 0%, #c9cdd7 48%, #8f93a1 100%)", boxShadow: shadow },
    depth: 34,
    drift: -220,
    rotate: 14,
  },
  {
    id: "dome",
    className: "right-[3%] top-[46%] h-20 w-40 rounded-t-full",
    style: { background: "linear-gradient(180deg, #44474a 0%, #151617 100%)", boxShadow: shadow },
    depth: 16,
    drift: -90,
  },
  {
    id: "capsule",
    className: "right-[20%] top-[60%] h-12 w-44 rounded-full",
    style: { background: "linear-gradient(180deg, #ffffff 0%, #b8bcc7 100%)", boxShadow: shadow },
    depth: 28,
    drift: -180,
    rotate: -12,
  },
];

function FloatingShape({
  shape,
  mx,
  my,
  scrollY,
  still,
}: {
  shape: Shape;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  scrollY: MotionValue<number>;
  still: boolean;
}) {
  const driftY = useTransform(scrollY, [0, 900], [0, shape.drift]);
  const mouseX = useTransform(mx, (v) => v * shape.depth);
  const mouseY = useTransform(my, (v) => v * shape.depth);
  const spin = useTransform(scrollY, [0, 900], [shape.rotate ?? 0, (shape.rotate ?? 0) + 40]);

  return (
    <motion.div
      aria-hidden="true"
      className={`absolute ${shape.className}`}
      style={still ? { ...shape.style, rotate: shape.rotate ?? 0 } : { ...shape.style, x: mouseX, y: mouseY, translateY: driftY, rotate: spin }}
    />
  );
}

/** Ambient shapes with scroll drift and gentle pointer parallax. Static under reduced motion. */
export function FloatingObjects() {
  const reduce = useReducedMotion() ?? false;
  const { scrollY } = useScroll();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;
    const move = (event: PointerEvent) => {
      rawX.set(event.clientX / window.innerWidth - 0.5);
      rawY.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, rawX, rawY]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block">
      {shapes.map((shape) => (
        <FloatingShape key={shape.id} shape={shape} mx={mx} my={my} scrollY={scrollY} still={reduce} />
      ))}
    </div>
  );
}
