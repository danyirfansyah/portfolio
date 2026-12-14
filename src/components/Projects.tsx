"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";

type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string | null;
  github: string | null;
  live: string | null;
  accent: [string, string];
};

const projects: Project[] = [
  {
    title: "SEEDS",
    description:
      "Platform web untuk mahasiswa baru, mahasiswa S1 dan S2, serta pengelolaan pembayaran kampus dalam satu sistem yang terintegrasi.",
    tech: ["Next.js", "Tailwind CSS"],
    image: "/images/seeds.png",
    github: null,
    live: "https://seeds.telkomuniversity.ac.id/auth/login",
    accent: ["#7c6cff", "#c86bff"],
  },
  {
    title: "Danantara",
    description:
      "Platform intelijen investasi Danantara (DIIP) dengan fitur peta ekonomi interaktif untuk memvisualisasikan dan menganalisis sebaran investasi di seluruh Indonesia.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/Danantara.png",
    github: null,
    live: "https://diip-os.digibox.ai/economic-map",
    accent: ["#c86bff", "#ff5ca8"],
  },
  {
    title: "Swiftstay",
    description:
      "Platform pencarian kos-kosan di sekitar Telkom University Bandung, memudahkan mahasiswa menemukan hunian yang sesuai kebutuhan.",
    tech: ["PHP", "Blade", "CSS"],
    image: null,
    github: "https://github.com/danyirfansyah/Swiftstay",
    live: null,
    accent: ["#ff5ca8", "#ffb36b"],
  },
  {
    title: "Socialog",
    description:
      "Website kuis interaktif untuk kelas SMP dan SMA pada mata pelajaran IPS dan PPKN, dirancang untuk membuat pembelajaran lebih menyenangkan.",
    tech: ["TypeScript", "JavaScript", "HTML"],
    image: null,
    github: "https://github.com/danyirfansyah/socialog",
    live: null,
    accent: ["#ffb36b", "#7c6cff"],
  },
];

function ProjectCard({
  project,
  index,
  imageX,
}: {
  project: Project;
  index: number;
  imageX: MotionValue<string>;
}) {
  const [a, b] = project.accent;
  return (
    <article className="group relative shrink-0 w-[86vw] md:w-[62vw] lg:w-[56vw] h-[72vh] md:h-[74vh] rounded-[2rem] overflow-hidden border border-white/[0.08] bg-ink-2">
      {/* Visual with inner parallax */}
      <div className="absolute inset-0 overflow-hidden">
        {project.image ? (
          <motion.div style={{ x: imageX }} className="absolute -inset-x-[12%] inset-y-0">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 768px) 90vw, 60vw"
              className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
            />
          </motion.div>
        ) : (
          <motion.div
            style={{
              x: imageX,
              background: `radial-gradient(60% 70% at 30% 30%, ${a}66 0%, transparent 60%), radial-gradient(60% 70% at 75% 65%, ${b}55 0%, transparent 60%), #0a0a0c`,
            }}
            className="absolute -inset-x-[12%] inset-y-0 flex items-center justify-center"
          >
            <span className="text-[22vw] md:text-[14vw] font-semibold tracking-[-0.06em] text-white/[0.07] select-none">
              {project.title}
            </span>
          </motion.div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end p-7 md:p-12">
        <p className="text-mist text-sm tabular-nums mb-3">
          0{index + 1} <span className="text-white/20">/ 0{projects.length}</span>
        </p>
        <h3 className="text-5xl md:text-7xl font-semibold tracking-[-0.045em] text-snow">{project.title}</h3>
        <p className="mt-4 max-w-xl text-snow/70 text-sm md:text-lg leading-relaxed">{project.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full glass border border-white/10 text-snow/80 text-xs"
            >
              {t}
            </span>
          ))}
          <span className="flex-1" />
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className="w-11 h-11 rounded-full glass border border-white/10 flex items-center justify-center text-snow hover:bg-white/15 transition-colors"
            >
              <IconBrandGithub size={18} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 pl-4 pr-3 h-11 rounded-full bg-snow text-black text-sm font-medium hover:bg-white transition-colors"
            >
              Visit <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  // Measure how far the track must travel horizontally
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.0005 });
  const x = useTransform(progress, (v) => -v * distance);
  const imageX = useTransform(progress, [0, 1], ["6%", "-6%"]);
  const titleX = useTransform(progress, [0, 1], ["0%", "-30%"]);
  const titleOpacity = useTransform(progress, [0, 0.25], [1, 0.25]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-ink"
      // vertical scroll length == horizontal travel, plus one screen to pin
      style={{ height: `calc(${distance}px + 100vh)` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <motion.div ref={trackRef} style={{ x }} className="flex items-center gap-5 md:gap-8 pl-6 md:pl-[8vw] pr-6 md:pr-[8vw] w-max will-change-transform">
          {/* Intro panel */}
          <motion.div
            style={{ x: titleX, opacity: titleOpacity }}
            className="shrink-0 w-[80vw] md:w-[34vw] pr-4"
          >
            <p className="text-[13px] uppercase tracking-[0.25em] text-mist mb-5">Selected work</p>
            <h2 className="text-6xl md:text-8xl font-semibold tracking-[-0.05em] leading-[0.92] text-snow">
              Things
              <br />
              I&apos;ve <span className="text-gradient">built.</span>
            </h2>
            <p className="mt-6 text-mist text-base md:text-lg max-w-xs">
              Keep scrolling — the work moves sideways.
            </p>
            <ArrowRight className="mt-6 text-snow/60" size={28} />
          </motion.div>

          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} imageX={imageX} />
          ))}

          {/* Outro panel */}
          <div className="shrink-0 w-[80vw] md:w-[34vw] h-[72vh] md:h-[74vh] rounded-[2rem] border border-white/[0.08] bg-ink-2 flex flex-col items-start justify-end p-8 md:p-12 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-iris/30 blur-[100px]" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-rose/25 blur-[100px]" />
            <p className="relative text-4xl md:text-5xl font-semibold tracking-[-0.04em] text-snow leading-tight">
              More on <span className="text-gradient">GitHub.</span>
            </p>
            <a
              href="https://github.com/danyirfansyah"
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-6 inline-flex items-center gap-2 px-5 h-11 rounded-full bg-snow text-black text-sm font-medium hover:bg-white transition-colors"
            >
              <IconBrandGithub size={16} /> @danyirfansyah
            </a>
          </div>
        </motion.div>

        {/* Progress */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <motion.div className="h-full bg-aurora origin-left" style={{ scaleX: progress }} />
        </div>
      </div>
    </section>
  );
}
