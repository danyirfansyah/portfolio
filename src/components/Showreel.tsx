"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";

/**
 * Canvas scrubbing: like Apple's image-sequence product pages, every frame is a pure
 * function of scroll progress. Instead of hundreds of JPEG frames we render the frame
 * procedurally: a particle field that morphs sphere → ring → "</>" as you scroll.
 */

const COUNT = 1800;
const PALETTE_STEPS = 64;
const STOPS: [number, number, number][] = [
  [124, 108, 255], // iris
  [200, 107, 255], // orchid
  [255, 92, 168], // rose
  [255, 179, 107], // peach
];

function buildPalette() {
  const out: string[] = [];
  for (let i = 0; i < PALETTE_STEPS; i++) {
    const t = (i / (PALETTE_STEPS - 1)) * (STOPS.length - 1);
    const a = STOPS[Math.floor(t)];
    const b = STOPS[Math.min(Math.ceil(t), STOPS.length - 1)];
    const f = t - Math.floor(t);
    const c = a.map((v, k) => Math.round(v + (b[k] - v) * f));
    out.push(`rgb(${c[0]},${c[1]},${c[2]})`);
  }
  return out;
}

function sphere(): Float32Array {
  const pts = new Float32Array(COUNT * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < COUNT; i++) {
    const y = 1 - (i / (COUNT - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts[i * 3] = Math.cos(th) * r;
    pts[i * 3 + 1] = y;
    pts[i * 3 + 2] = Math.sin(th) * r;
  }
  return pts;
}

function torus(): Float32Array {
  const pts = new Float32Array(COUNT * 3);
  const R = 0.95;
  const r = 0.28;
  for (let i = 0; i < COUNT; i++) {
    const u = (i / COUNT) * Math.PI * 2 * 1;
    const v = ((i * 37) % COUNT) / COUNT * Math.PI * 2;
    pts[i * 3] = (R + r * Math.cos(v)) * Math.cos(u);
    pts[i * 3 + 1] = r * Math.sin(v);
    pts[i * 3 + 2] = (R + r * Math.cos(v)) * Math.sin(u);
  }
  return pts;
}

function glyph(text: string): Float32Array {
  const W = 480;
  const H = 220;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.font = "700 190px ui-monospace, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, W / 2, H / 2 + 8);
  const data = ctx.getImageData(0, 0, W, H).data;
  const hits: [number, number][] = [];
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (data[(y * W + x) * 4 + 3] > 128) hits.push([x, y]);
    }
  }
  const pts = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const [x, y] = hits.length ? hits[Math.floor(((i * 7919) % COUNT) / COUNT * hits.length)] : [W / 2, H / 2];
    pts[i * 3] = ((x - W / 2) / (W / 2)) * 1.25;
    pts[i * 3 + 1] = ((y - H / 2) / (W / 2)) * 1.25;
    pts[i * 3 + 2] = (((i * 31) % 100) / 100 - 0.5) * 0.12;
  }
  return pts;
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function Caption({
  progress,
  range,
  eyebrow,
  title,
  body,
}: {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  eyebrow: string;
  title: string;
  body: string;
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, [range[0], range[3]], [40, -40]);
  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-x-0 bottom-[12vh] md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-[8vw] md:right-auto max-w-md px-6 md:px-0 text-center md:text-left pointer-events-none"
    >
      <p className="text-[13px] uppercase tracking-[0.25em] text-mist mb-3">{eyebrow}</p>
      <h3 className="text-5xl md:text-7xl font-semibold tracking-[-0.04em] text-gradient pb-1">{title}</h3>
      <p className="mt-4 text-mist text-base md:text-lg leading-snug">{body}</p>
    </motion.div>
  );
}

export default function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<{
    shapes: Float32Array[];
    palette: string[];
    raf: number;
    p: number;
  } | null>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.0005 });

  const draw = () => {
    const canvas = canvasRef.current;
    const s = stateRef.current;
    if (!canvas || !s) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const p = s.p;
    const toRing = smooth(0.22, 0.42, p);
    const toGlyph = smooth(0.58, 0.8, p);
    const [A, B, C] = s.shapes;

    // Rotation unwinds to zero as the glyph forms so it faces the viewer
    const rotY = p * Math.PI * 3.2 * (1 - toGlyph);
    const rotX = (0.35 + toRing * 0.55) * (1 - toGlyph);
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const cx = Math.cos(rotX), sx = Math.sin(rotX);

    const isDesktop = w >= 768;
    const centerX = isDesktop ? w * 0.62 : w * 0.5;
    const centerY = isDesktop ? h * 0.5 : h * 0.4;
    const size = Math.min(w * (isDesktop ? 0.5 : 0.9), h * 0.8) * 0.42;
    const breathe = 1 + Math.sin(p * Math.PI * 6) * 0.015;
    const f = 3.2;

    // Soft glow behind the particles
    const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, size * 1.9);
    glow.addColorStop(0, `rgba(200,107,255,${0.16 + toGlyph * 0.08})`);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < COUNT; i++) {
      const k = i * 3;
      // morph: sphere → ring → glyph, with a slight per-particle stagger
      const stagger = ((i * 13) % 100) / 100;
      const t1 = clamp(toRing * 1.25 - stagger * 0.25);
      const t2 = clamp(toGlyph * 1.25 - stagger * 0.25);
      let x = A[k] + (B[k] - A[k]) * t1;
      let y = A[k + 1] + (B[k + 1] - A[k + 1]) * t1;
      let z = A[k + 2] + (B[k + 2] - A[k + 2]) * t1;
      x += (C[k] - x) * t2;
      y += (C[k + 1] - y) * t2;
      z += (C[k + 2] - z) * t2;

      // rotate
      const x1 = x * cy + z * sy;
      const z1 = -x * sy + z * cy;
      const y1 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;

      const persp = f / (f + z2);
      const px = centerX + x1 * size * persp * breathe;
      const py = centerY + y1 * size * persp * breathe;
      const depth = clamp((1 - z2) / 2);
      const r = (0.6 + depth * 1.4) * (1 + toGlyph * 0.2);

      const ci = Math.round(clamp((x1 + 1.3) / 2.6) * (PALETTE_STEPS - 1));
      ctx.globalAlpha = 0.25 + depth * 0.75;
      ctx.fillStyle = s.palette[ci];
      ctx.fillRect(px - r / 2, py - r / 2, r, r);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  };

  const requestDraw = () => {
    const s = stateRef.current;
    if (!s || s.raf) return;
    s.raf = requestAnimationFrame(() => {
      s.raf = 0;
      draw();
    });
  };

  useEffect(() => {
    stateRef.current = {
      shapes: [sphere(), torus(), glyph("</>")],
      palette: buildPalette(),
      raf: 0,
      p: progress.get(),
    };
    requestDraw();
    const onResize = () => requestDraw();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (stateRef.current?.raf) cancelAnimationFrame(stateRef.current.raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(progress, "change", (v) => {
    if (!stateRef.current) return;
    stateRef.current.p = v;
    requestDraw();
  });

  const barScale = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} className="relative h-[420vh] bg-ink">
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden />

        <Caption
          progress={progress}
          range={[0, 0.04, 0.2, 0.28]}
          eyebrow="01 — Think"
          title="Ideas first."
          body="Every product starts as a rough sphere of possibilities. I listen, research and shape the problem before writing a line."
        />
        <Caption
          progress={progress}
          range={[0.32, 0.4, 0.54, 0.62]}
          eyebrow="02 — Design"
          title="Then, form."
          body="Structure, motion and interface come together into a system that feels effortless to use."
        />
        <Caption
          progress={progress}
          range={[0.68, 0.78, 0.95, 1.01]}
          eyebrow="03 — Build"
          title="Shipped in code."
          body="Clean, typed and fast. Built with Next.js, React and TypeScript, ready for real users."
        />

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-40 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <motion.div className="h-full bg-aurora origin-left" style={{ scaleX: barScale }} />
        </div>
      </div>
    </section>
  );
}
