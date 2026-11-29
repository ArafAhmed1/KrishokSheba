"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Compass,
  Sprout,
  Wheat,
  Tractor,
} from "lucide-react";

const HERO_SLIDES = [
  {
    src: "/images/home/hero-fields.jpg",
    labelKey: "hero.slide1",
  },
  {
    src: "/images/home/hero-rice-planting.jpg",
    labelKey: "hero.slide2",
  },
  {
    src: "/images/home/hero-harvest.jpg",
    labelKey: "hero.slide3",
  },
];

const SWITCH_MS = 7000;

const BOTTOM_FEATURES = [
  { icon: Sprout, labelKey: "hero.bottom1" },
  { icon: Wheat, labelKey: "hero.bottom2" },
  { icon: Tractor, labelKey: "hero.bottom3" },
];

const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.5 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};
const slideRight = {
  hidden: { opacity: 0, x: -30 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

function GrainOverlay() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
      style={{ zIndex: 3 }}
      aria-hidden="true"
    >
      <filter id="hg">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.65"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#hg)" />
    </svg>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { t } = useTranslation();
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setCurrentIdx((index) => (index + 1) % HERO_SLIDES.length);
    }, SWITCH_MS);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  return (
    <section
      className="home-hero relative h-[88vh] min-h-screen w-full overflow-hidden max-[360px]:!min-h-[840px]"
      style={{ minHeight: "max(100vh, 760px)" }}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={HERO_SLIDES[currentIdx].src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 1.2 }}
          className="absolute inset-0"
          style={{ zIndex: 2 }}
        >
          <Image
            src={HERO_SLIDES[currentIdx].src}
            alt=""
            fill
            priority={currentIdx === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* ── Grain ──────────────────────────────────────────────────────── */}
      <GrainOverlay />

      {/* ── Overlays ───────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 4 }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(16,23,54,0.90) 0%, rgba(25,34,74,0.60) 44%, rgba(16,23,54,0.18) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(16,23,54,0.82) 0%, transparent 44%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, transparent 25%)",
          }}
        />
      </div>

      {/* ── Glow orbs ──────────────────────────────────────────────────── */}
      {!prefersReduced && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 5 }}
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(124,140,242,0.30), transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.06, 0.14, 0.06] }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3,
            }}
            className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(233,155,60,0.20), transparent 70%)",
              filter: "blur(32px)",
            }}
          />
        </div>
      )}

      {/* ── Slide indicators ───────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-[5.5rem] left-1/2 -translate-x-1/2 flex flex-row gap-1 items-center"
        style={{ zIndex: 30 }}
      >
        {HERO_SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            onClick={() => setCurrentIdx(i)}
            className="flex items-center justify-center p-1"
            aria-label={`Go to slide ${i + 1}: ${t(slide.labelKey)}`}
            aria-pressed={currentIdx === i}
          >
            <motion.span
              animate={{
                height: 6,
                width: currentIdx === i ? 24 : 8,
                background:
                  currentIdx === i ? "#E99B3C" : "rgba(255,255,255,0.30)",
              }}
              transition={{
                duration: prefersReduced ? 0 : 0.3,
                ease: "easeInOut",
              }}
              className="block rounded-full"
            />
          </button>
        ))}
      </motion.div>

      {/* ── Main content ────────────────────────────────────────────────── */}
      <div
        className="relative h-full px-6 lg:px-14 flex flex-col justify-center"
        style={{ zIndex: 20 }}
      >
        <motion.div
          variants={containerV}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          {/* Tag pill */}
          <motion.div variants={slideRight} className="mb-4 sm:mb-6">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border
                         text-[11px] font-bold tracking-widest uppercase backdrop-blur-sm"
              style={{
                fontFamily: "'Josefin Sans', sans-serif",
                background: "rgba(233,155,60,0.18)",
                borderColor: "rgba(233,155,60,0.45)",
                color: "#F2C14E",
              }}
            >
              <Compass size={13} />
             {t("hero.tag")}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-6xl lg:text-[66px] font-extrabold text-white
                       leading-[1.05] tracking-tight mb-4 sm:mb-6"
            style={{ fontFamily: "'Josefin Sans', sans-serif" }}
          >
           {t("hero.title1")}
            <br />
            <span style={{ color: "#F2C14E" }}>{t("hero.title2")}</span> {t("hero.title3")}
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={fadeUp}
            className="text-[16px] text-white/65 leading-relaxed mb-6 sm:mb-8 max-w-md"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2 sm:gap-3">
            <Link
              href="/crops"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full
                         font-bold text-[13px] uppercase tracking-wide shadow-lg transition-all duration-300"
              style={{
                fontFamily: "'Josefin Sans', sans-serif",
                background: "#E99B3C",
                color: "#fff",
              }}
            >
              {t("hero.ctaExplore")}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              href="/smart-ai-chatbot"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full
                         font-bold text-[13px] uppercase tracking-wide border transition-all duration-300"
              style={{
                fontFamily: "'Josefin Sans', sans-serif",
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(8px)",
                borderColor: "rgba(255,255,255,0.25)",
                color: "#fff",
              }}
            >
              {t("hero.ctaAi")}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Bottom feature strip ────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.9, duration: 0.75 }}
        className="absolute bottom-0 left-0 right-0 border-t"
        style={{
          zIndex: 20,
          background: "rgba(16,23,54,0.70)",
          backdropFilter: "blur(14px)",
          borderColor: "rgba(255,255,255,0.10)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-3 py-4">
            {BOTTOM_FEATURES.map(({ icon: Icon, labelKey }, i) => (
              <div
                key={labelKey}
                className="flex items-center justify-center gap-2.5 px-4 py-1"
                style={{
                  borderRight:
                    i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none",
                }}
              >
                <Icon size={18} className="text-[#F2C14E]" />
                <span
                  className="text-white/65 text-[12px] font-semibold hidden sm:block"
                  style={{ fontFamily: "'Josefin Sans', sans-serif" }}
                >
                  {t(labelKey)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

    </section>
  );
}
