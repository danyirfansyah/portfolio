"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const statement =
  "I'm a Full Stack Developer from Indonesia who turns complex problems into simple, beautiful and fast web experiences. I obsess over every pixel and every millisecond — because great software should feel effortless.";

const highlight = new Set(["simple,", "beautiful", "fast", "effortless."]);

const stats = [
  { value: "50+", label: "Projects built" },
  { value: "3+", label: "Years of experience" },
  { value: "20+", label: "Happy clients" },
  { value: "10+", label: "Technologies" },
];

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const isHighlight = highlight.has(children);
  return (
    <motion.span style={{ opacity }} className={`mr-[0.25em] ${isHighlight ? "text-gradient" : ""}`}>
      {children}
    </motion.span>
  );
}

function Stat({ value, label, index }: { value: string; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Each card drifts at its own speed for a layered parallax feel
  const y = useTransform(scrollYProgress, [0, 1], [60 + index * 40, -60 - index * 40]);
  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="rounded-3xl bg-ink-3 border border-white/[0.06] p-8 md:p-10"
    >
      <p className="text-5xl md:text-6xl font-semibold tracking-[-0.04em] text-gradient">{value}</p>
      <p className="mt-3 text-mist text-sm md:text-base">{label}</p>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = statement.split(" ");

  return (
    <section id="about" className="relative bg-ink">
      <div ref={ref} className="relative h-[260vh]">
        <div className="sticky top-0 h-screen flex items-center">
          <div className="max-w-5xl mx-auto px-6">
            <p className="text-[13px] uppercase tracking-[0.25em] text-mist mb-8">About me</p>
            <p className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.1] text-snow flex flex-wrap">
              {words.map((w, i) => {
                const start = (i / words.length) * 0.85;
                const end = start + 0.85 / words.length + 0.04;
                return (
                  <Word key={i} progress={scrollYProgress} range={[start, end]}>
                    {w}
                  </Word>
                );
              })}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-40 pt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} index={i % 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
