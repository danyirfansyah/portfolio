"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import { Mail } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

const socials = [
  { icon: IconBrandGithub, href: "https://github.com/danyirfansyah", label: "GitHub" },
  { icon: IconBrandLinkedin, href: "https://www.linkedin.com/in/dany-irfansyah/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:danyirfansyah23@gmail.com", label: "Email" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Pinned hero: content zooms out, blurs and fades while the page scrolls underneath
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.82]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const blurPx = useTransform(scrollYProgress, [0, 0.5], [0, 14]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;
  const y = useTransform(scrollYProgress, [0, 0.6], [0, -80]);

  // Parallax layers move at different speeds
  const orb1Y = useTransform(scrollYProgress, [0, 1], [0, 380]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const orb3Y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <section ref={ref} className="relative h-[190vh] bg-ink">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center pt-12">
        {/* Parallax aurora */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            style={{ y: orb1Y }}
            className="absolute -top-40 -left-40 w-[42rem] h-[42rem] rounded-full bg-iris/30 blur-[140px]"
          />
          <motion.div
            style={{ y: orb2Y }}
            className="absolute top-1/3 -right-48 w-[38rem] h-[38rem] rounded-full bg-rose/25 blur-[140px]"
          />
          <motion.div
            style={{ y: orb3Y }}
            className="absolute -bottom-56 left-1/4 w-[34rem] h-[34rem] rounded-full bg-peach/15 blur-[140px]"
          />
          <motion.div
            style={{
              y: gridY,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            }}
            className="absolute -inset-y-40 inset-x-0"
          />
        </div>

        <motion.div style={{ scale, opacity, filter, y }} className="relative z-10 flex-1 min-h-0 flex flex-col items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease }}
            className="mb-[3.5vh] inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-[13px] text-snow/80"
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
            </span>
            Available for new opportunities
          </motion.div>

          <h1 className="font-semibold tracking-[-0.045em] leading-[0.92] text-[min(17vw,13vh)] sm:text-[min(13vw,14vh)] lg:text-[min(10.5rem,15vh)]">
            <motion.span
              className="block text-snow"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease, delay: 0.1 }}
            >
              Dany
            </motion.span>
            <motion.span
              className="block text-gradient pb-2"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease, delay: 0.22 }}
            >
              Irfansyah.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.45 }}
            className="mt-[3.5vh] max-w-xl mx-auto text-lg md:text-2xl text-mist leading-snug tracking-tight"
          >
            Full Stack Developer crafting{" "}
            <span className="text-snow">fast, beautiful</span>{" "}web experiences with Next.js, React &amp;
            TypeScript.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.6 }}
            className="mt-[4vh] flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-snow text-black text-[15px] font-medium hover:bg-white hover:scale-[1.03] active:scale-[0.98] transition-transform"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full text-[15px] font-medium text-snow border border-white/20 hover:border-white/40 hover:bg-white/5 transition-colors"
            >
              Get in touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-[3vh] flex items-center justify-center gap-2"
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full flex items-center justify-center text-mist hover:text-snow hover:bg-white/10 transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: hintOpacity }}
          className="relative z-10 shrink-0 pt-4 pb-[3vh] flex flex-col items-center gap-3 text-mist"
        >
          <span className="text-[11px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="relative w-px h-10 bg-white/15 overflow-hidden">
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-aurora"
              animate={{ y: [-16, 40] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
