"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Code2, Server, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    blurb: "Interfaces that feel fast, fluid and alive.",
    accent: "#7c6cff",
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "TypeScript", level: 83 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 76 },
      { name: "HTML / CSS", level: 95 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    blurb: "APIs and data layers that hold everything together.",
    accent: "#ff5ca8",
    skills: [
      { name: "Node.js / Express", level: 48 },
      { name: "Python / FastAPI", level: 42 },
      { name: "PostgreSQL", level: 45 },
      { name: "MongoDB", level: 38 },
      { name: "REST API", level: 47 },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    blurb: "The workflow behind shipping with confidence.",
    accent: "#ffb36b",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "Docker", level: 44 },
      { name: "Figma", level: 73 },
      { name: "Vercel", level: 65 },
      { name: "CI/CD Pipelines", level: 65 },
    ],
  },
];

const techRowA = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js", "Vercel", "Figma"];
const techRowB = ["Python", "FastAPI", "PostgreSQL", "MongoDB", "Docker", "Git", "REST API", "CI/CD"];

function SkillBar({ name, level, accent, delay }: { name: string; level: number; accent: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref}>
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-snow/90 text-sm md:text-[15px]">{name}</span>
        <span className="text-mist text-xs tabular-nums">{level}%</span>
      </div>
      <div className="h-[3px] rounded-full bg-white/[0.07] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${accent}55, ${accent})` }}
        />
      </div>
    </div>
  );
}

function StackCard({
  category,
  index,
  total,
  progress,
}: {
  category: (typeof skillCategories)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - 1 - index) * 0.25]);
  const Icon = category.icon;

  return (
    <div className="sticky top-0 h-screen flex items-center justify-center px-4 md:px-6">
      <motion.div
        style={{ scale, top: `calc(-5vh + ${index * 26}px)` }}
        className="relative w-full max-w-5xl rounded-[2rem] border border-white/[0.08] bg-ink-2 overflow-hidden origin-top"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(120% 80% at 0% 0%, ${category.accent}26 0%, transparent 55%), radial-gradient(80% 60% at 100% 100%, ${category.accent}14 0%, transparent 60%)`,
          }}
        />
        <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-black pointer-events-none z-10" />

        <div className="relative grid md:grid-cols-2 gap-10 md:gap-16 p-8 md:p-14">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: `${category.accent}1f`, color: category.accent }}
              >
                <Icon size={22} />
              </div>
              <h3 className="text-4xl md:text-6xl font-semibold tracking-[-0.04em] text-snow">
                {category.title}
              </h3>
              <p className="mt-4 text-mist text-base md:text-xl leading-snug max-w-sm">{category.blurb}</p>
            </div>
            <p className="text-mist/60 text-sm tabular-nums">
              0{index + 1} / 0{total}
            </p>
          </div>
          <div className="flex flex-col justify-center gap-6">
            {category.skills.map((s, i) => (
              <SkillBar key={s.name} {...s} accent={category.accent} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function MarqueeRow({ items, x }: { items: string[]; x: MotionValue<string> }) {
  const loop = [...items, ...items, ...items];
  return (
    <motion.div style={{ x }} className="flex gap-4 whitespace-nowrap will-change-transform">
      {loop.map((t, i) => (
        <span
          key={i}
          className="shrink-0 text-4xl md:text-7xl font-semibold tracking-[-0.04em] text-snow/15 hover:text-snow transition-colors duration-500"
        >
          {t}
          <span className="text-gradient mx-4">•</span>
        </span>
      ))}
    </motion.div>
  );
}

export default function Skills() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  const marqueeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: mq } = useScroll({ target: marqueeRef, offset: ["start end", "end start"] });
  const xA = useTransform(mq, [0, 1], ["0%", "-35%"]);
  const xB = useTransform(mq, [0, 1], ["-35%", "0%"]);

  return (
    <section id="skills" className="relative bg-ink">
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-8 text-center">
        <p className="text-[13px] uppercase tracking-[0.25em] text-mist mb-5">Expertise</p>
        <h2 className="text-5xl md:text-8xl font-semibold tracking-[-0.045em] leading-[0.95] text-snow">
          What I <span className="text-gradient">work with.</span>
        </h2>
      </div>

      <div ref={stackRef} className="relative">
        {skillCategories.map((c, i) => (
          <StackCard key={c.title} category={c} index={i} total={skillCategories.length} progress={scrollYProgress} />
        ))}
      </div>

      <div ref={marqueeRef} className="pt-4 pb-24 md:pb-32 flex flex-col gap-2 md:gap-4 overflow-hidden">
        <MarqueeRow items={techRowA} x={xA} />
        <MarqueeRow items={techRowB} x={xB} />
      </div>
    </section>
  );
}
