import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { fadeUp } from "./motion";

export function Eyebrow({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "navy" }) {
  const color = tone === "green" ? "text-green" : "text-navy/60";
  const line = tone === "green" ? "bg-green" : "bg-navy/40";
  return (
    <p className={`eyebrow flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] sm:text-sm ${color}`}>
      <span className={`h-px w-8 ${line}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      custom={delay}
    >
      {children}
    </Tag>
  );
}

// Headings render as plain text. The old word-by-word slide-in never fired
// (the clipped words were never "in view"), which left every heading invisible.
export function SplitWords({ text, className = "" }: { text: string; className?: string; delay?: number }) {
  return <span className={className}>{text}</span>;
}

export function Magnetic({ children, className = "", strength = 0.3 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function GrainOverlay() {
  return <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 z-[1] opacity-[0.035]" />;
}
