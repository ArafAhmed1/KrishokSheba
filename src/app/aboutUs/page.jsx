"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sprout, Users, Target, Lightbulb, Award,
  ArrowRight, Leaf, Globe, Heart, Zap
} from "lucide-react";
import Header from "@/components/shared/Header";

// ─── Tab data ─────────────────────────────────────────────────────────────────

function getAccent(tab) {
  const { accent } = tab;
  return { accent, accentLight: `${accent}${tab.accentAlpha}` };
}

// ─── Tab data ─────────────────────────────────────────────────────────────────

const TABS = [
  {
    id: "story", label: "Our Story", icon: Sprout,
    accent: "#3949AB", accentAlpha: "18",
    badge: "The Idea",
    headline: "Designed Around Bangladesh’s Fields",
    subline: "A digital space for crop information, planning tools, and farmer-buyer connections.",
    paragraphs: [
      "krishokSheba is a project concept for bringing crop information, planning tools, and farmer-buyer connections into one web app.",
      "The platform is designed around the gap between information available online and decisions made on a farm.",
      "Its interface brings common farm tasks together, with the goal of keeping important details easier to find.",
      "This version of krishokSheba includes a marketplace, farm tools, and dashboards; features will continue to evolve as the project grows.",
    ],
    stat: { value: "One", label: "connected workspace" },
  },
  {
    id: "mission", label: "Mission", icon: Target,
    accent: "#7C8CF2", accentAlpha: "22",
    badge: "Our Purpose",
    headline: "Useful Information Within Reach",
    subline: "Tools and information designed to support farm planning and communication.",
    paragraphs: [
      "A growing season brings many choices, from selecting crops to planning water, costs, and timing. Access to useful information can help people think through those choices.",
      "krishokSheba aims to make agricultural information easier to access while leaving decisions with growers.",
      "The project is intended to support clearer records, more informed planning, and communication across the agricultural community.",
      "Future improvements may include offline access, voice-friendly experiences, and more location-aware information.",
    ],
    stat: { value: "Local", label: "needs shape each region" },
  },
  {
    id: "team", label: "Our Team", icon: Users,
    accent: "#F2C14E", accentAlpha: "22",
    badge: "How It Is Built",
    headline: "A Digital Space Still Taking Shape",
    subline: "A project for growers, buyers, and people learning about agriculture.",
    paragraphs: [
      "krishokSheba is being developed as a digital platform for growers, buyers, and agriculture learners.",
      "The platform brings together reference content and basic tools for exploring crop, weather, and market information.",
      "The experience should be shaped around real user needs, including people with different levels of digital experience.",
      "The project can continue to grow through feedback from farmers, buyers, students, and anyone interested in local agriculture.",
    ],
    stat: { value: "Together", label: "built around user needs" },
  },
  {
    id: "technology", label: "Technology", icon: Lightbulb,
    accent: "#E99B3C", accentAlpha: "22",
    badge: "Technology",
    headline: "Tools Shaped for Local Farming",
    subline: "A browser-based app built with Next.js and MongoDB.",
    paragraphs: [
      "The app combines locally relevant crop content with information users enter in its planning tools.",
      "Planner pages organize user selections into a practical starting point; they do not replace guidance from agricultural specialists.",
      "The web app is built with Next.js and MongoDB and is designed to work through standard browser access.",
      "Protecting account details matters; users should avoid entering sensitive personal or financial information into a demo environment.",
    ],
    stat: { value: "Useful", label: "tools for farm planning" },
  },
  {
    id: "impact", label: "Impact", icon: Award,
    accent: "#19224A", accentAlpha: "22",
    badge: "Project Direction",
    headline: "A Project Built for Continued Learning",
    subline: "A work in progress, with room to learn from real users.",
    paragraphs: [
      "The platform is intended to make crop information, planning, and buyer communication easier to manage in one place.",
      "Weather and local conditions can change quickly, so forecasts and generated suggestions should be checked against trusted local sources.",
      "krishokSheba includes a student-area concept for exploring agriculture topics and connecting learning with practice.",
      "krishokSheba is an evolving project; its impact should be measured through real, verifiable user feedback and outcomes.",
    ],
    stat: { value: "Growing", label: "with each iteration" },
  },
];


// ─── Floating leaves ──────────────────────────────────────────────────────────

function FloatingLeaves() {
  const leaves = ["🌿", "🌾", "🍃", "🌱"];
  return (
    <>
      {leaves.map((leaf, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl pointer-events-none select-none"
          style={{
            top: `${15 + i * 18}%`,
            left: i % 2 === 0 ? `${4 + i * 2}%` : undefined,
            right: i % 2 !== 0 ? `${4 + i * 2}%` : undefined,
          }}
          animate={{ y: [0, -16, 0], rotate: [0, 8, -8, 0], opacity: [0.08, 0.16, 0.08] }}
          transition={{ duration: 5 + i * 1.5, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" }}
        >
          {leaf}
        </motion.div>
      ))}
    </>
  );
}

// ─── Page Banner ──────────────────────────────────────────────────────────────

function PageBanner() {
  return (
    <div className="relative h-56 sm:h-64 w-full">
      <Image
        src="/images/planner-bg.jpg"
        alt="About krishokSheba"
        fill
        className="object-cover object-center"
        sizes="100vw"
        quality={90}
        priority
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/40 to-black/75" />
      <div className="absolute inset-0 bg-primary/25 mix-blend-multiply" />

      <FloatingLeaves />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-highlight/20 border border-highlight/40 text-highlight
            text-xs font-bold tracking-widest uppercase mb-4"
        >
          <Heart size={13} />
          About krishokSheba
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight mb-3"
        >
          Grown From the Soil,{" "}
          <span className="text-highlight">Built for the Farmer.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-white/60 text-sm max-w-sm"
        >
          Our story, mission, team, technology and impact — all in one place
        </motion.p>
      </div>
    </div>
  );
}

// ─── Animated word reveal for headline ───────────────────────────────────────

function AnimatedHeadline({ text, accent }) {
  const words = text.split(" ");
  return (
    <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground leading-tight mb-2">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </h2>
  );
}

// ─── Paragraph block with staggered reveal ───────────────────────────────────

function ParagraphBlock({ text, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 + index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-5 border-l-2 mb-6 last:mb-0"
      style={{ borderColor: "var(--tab-accent, #161BA3)" }}
    >
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.15 + index * 0.12, duration: 0.4 }}
        className="absolute left-[-2px] top-0 bottom-0 w-0.5 origin-top"
        style={{ backgroundColor: "var(--tab-accent, #161BA3)" }}
      />
      <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
        {text}
      </p>
    </motion.div>
  );
}

// ─── Stat pill ────────────────────────────────────────────────────────────────

function StatPill({ tab }) {
  const { accent, accentLight } = getAccent(tab);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.7, duration: 0.5, type: "spring", stiffness: 200 }}
      className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl border mt-8"
      style={{ backgroundColor: accentLight, borderColor: `${accent}30` }}
    >
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.4 }}
        className="text-2xl font-extrabold tracking-tight"
        style={{ color: accent }}
      >
        {tab.stat.value}
      </motion.span>
      <span className="text-sm text-muted-foreground font-medium">{tab.stat.label}</span>
    </motion.div>
  );
}

// ─── Tab button ───────────────────────────────────────────────────────────────

function TabButton({ tab, isActive, onClick, index }) {
  const Icon = tab.icon;
  const { accent, accentLight } = getAccent(tab);
  return (
    <motion.button
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="relative flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold
        transition-colors whitespace-nowrap focus:outline-none"
      style={{
        color:           isActive ? accent : undefined,
        backgroundColor: isActive ? accentLight : "transparent",
      }}
    >
      <Icon size={15} />
      <span className="hidden sm:inline">{tab.label}</span>
      <span className="sm:hidden">{tab.label.split(" ")[0]}</span>
      <AnimatePresence>
        {isActive && (
          <motion.div
            layoutId="tab-underline"
            className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
            style={{ backgroundColor: accent }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}

// ─── Content section with decorative icon ────────────────────────────────────

function ContentSection({ tab }) {
  const Icon = tab.icon;
  const { accent, accentLight } = getAccent(tab);

  return (
    <motion.div
      key={tab.id}
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ "--tab-accent": accent }}
    >
      {/* Section header */}
      <div className="flex items-start gap-4 mb-8">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.05 }}
          className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 mt-1"
          style={{ backgroundColor: accentLight, border: `1.5px solid ${accent}30` }}
        >
          <Icon size={26} style={{ color: accent }} />
        </motion.div>

        <div className="flex-1 min-w-0">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08, duration: 0.35 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold
              tracking-widest uppercase mb-3"
            style={{ backgroundColor: accentLight, color: accent, border: `1px solid ${accent}25` }}
          >
            <Zap size={10} />
            {tab.badge}
          </motion.span>

          <AnimatedHeadline text={tab.headline} accent={accent} />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-muted-foreground text-sm leading-relaxed"
          >
            {tab.subline}
          </motion.p>
        </div>
      </div>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="h-px bg-border mb-8 origin-left"
      />

      {/* Paragraphs */}
      <div>
        {tab.paragraphs.map((para, i) => (
          <ParagraphBlock key={i} text={para} index={i} />
        ))}
      </div>

      {/* Stat pill */}
      <StatPill tab={tab} />
    </motion.div>
  );
}


// ─── Main page ────────────────────────────────────────────────────────────────

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("story");
  const currentTab = TABS.find((t) => t.id === activeTab);

  return (
    <div className="min-h-screen bg-background">
      <Header></Header>
      {/* Banner */}
      <PageBanner />

      {/* Content card — overlaps banner */}
      <div className="max-w-5xl mx-auto px-4 -mt-10 pb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="bg-card border border-border rounded-3xl shadow-2xl shadow-black/10 overflow-hidden"
        >
          {/* ── Tab bar ── */}
          <div className="bg-muted/20 border-b border-border px-4 sm:px-6 py-3 overflow-x-auto">
            <div className="flex gap-1 min-w-max sm:min-w-0">
              {TABS.map((tab, i) => (
                <TabButton
                  key={tab.id}
                  tab={tab}
                  isActive={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  index={i}
                />
              ))}
            </div>
          </div>

          {/* ── Content ── */}
          <div className="p-6 sm:p-8 min-h-[520px]">
            <AnimatePresence mode="wait">
              <ContentSection key={activeTab} tab={currentTab} />
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-muted-foreground mt-5
            flex items-center justify-center gap-1.5"
        >
          <Sprout size={12} className="text-primary" />
          krishokSheba — Tools for farm planning, crop information, and communication.
        </motion.p>
      </div>
    </div>
  );
}