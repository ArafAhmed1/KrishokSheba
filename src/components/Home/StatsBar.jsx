"use client";

/**
 * StatsBar
 * Abstract CSS gradient background — no image dependency.
 * Deep indigo mesh gradient with citrus light accents
 * that echo the hero's warm sunset tones without repeating the image.
 * Glass container floats over it with white divider lines.
 */
import { useTranslation } from "react-i18next";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sprout, ShoppingBasket, Brain, MapPin } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const STATS = [
  {
    icon: Sprout,
    label: "stats.item1Label",
    desc: "stats.item1Desc",
    iconColor: "text-secondary",
  },
  {
    icon: ShoppingBasket,
    label: "stats.item2Label",
    desc: "stats.item2Desc",
    iconColor: "text-highlight",
  },
  {
    icon: Brain,
    label: "stats.item3Label",
    desc: "stats.item3Desc",
    iconColor: "text-secondary",
  },
  {
    icon: MapPin,
    label: "stats.item4Label",
    desc: "stats.item4Desc",
    iconColor: "text-highlight",
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { t } = useTranslation();
  return (
    <section
      className="relative overflow-hidden"
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        paddingBottom: "4rem",
        // Distinct from the hero and independent of image assets
        background: `
          radial-gradient(ellipse at 0% 50%, #1B1D5E 0%, transparent 60%),
          radial-gradient(ellipse at 100% 50%, #2E317D 0%, transparent 55%),
          radial-gradient(ellipse at 50% 100%, #F2C14E22 0%, transparent 50%),
          radial-gradient(ellipse at 30% 0%, #6669BB18 0%, transparent 45%),
          linear-gradient(135deg, #0A0B2E 0%, #1A1C4A 50%, #0D0F3D 100%)
        `,
      }}
    >
      {/* Subtle dot texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Warm amber glow at bottom — echoes hero sunset */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2
        w-[500px] h-24 bg-highlight/10 blur-3xl pointer-events-none"
      />

      {/* Content */}
      <div
        ref={ref}
        className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10 pt-14 pb-8"
      >
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-white/30 text-xs font-bold
            tracking-[0.25em] uppercase mb-10"
        >
        {  t("stats.title")}
        </motion.p>

        {/* Glass card container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4
            divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-white/10
            bg-white/[0.07] backdrop-blur-xl
            border border-white/15
            rounded-3xl overflow-hidden
            shadow-2xl shadow-black/40"
        >
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.2 + i * 0.1,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col items-center text-center
                  px-6 py-10 hover:bg-white/[0.06]
                  transition-colors duration-300"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-2xl
                  bg-white/8 border border-white/10
                  flex items-center justify-center mb-5
                  group-hover:scale-110 group-hover:border-white/25
                  transition-all duration-300"
                >
                  <Icon size={22} className={stat.iconColor} />
                </div>

                <p className="text-white font-bold text-xl xl:text-2xl mb-2">
                 {t(stat.label)}
                </p>

                {/* Desc */}
                <p className="text-white/35 text-xs">{t(stat.desc)}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
