"use client";

/**
 * AboutUs
 * Sits before CTASection.
 *
 * Design:
 * - Light bg-background section — palette cleanser after dark Testimonials
 * - Left: project overview and guiding principles
 * - Right: stacked image collage (about-sunflower-farmer + about-rice-workers) with
 *   overlapping layout and a floating "Why We Built This" card
 * - Uses a warm, human-focused layout
 */

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Heart,
  Sprout,
  Globe,
  Handshake,
  Microscope,
} from "lucide-react";

// ─── Values ───────────────────────────────────────────────────────────────────

const VALUES = [
  {
    icon: Sprout,
    title: "Designed for Growers",
    desc: "Tools aim to make crop details and everyday farm tasks easier to organize.",
  },
  {
    icon: Handshake,
    title: "Grower-Buyer Connections",
    desc: "Crop listings and messaging give users a way to discuss produce directly.",
  },
  {
    icon: Microscope,
    title: "General Farming Information",
    desc: "Suggestions are starting points; confirm important choices with a local expert.",
  },
  {
    icon: Globe,
    title: "Local Farming Context",
    desc: "The project focuses on crops and growing seasons relevant to Bangladesh.",
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AboutUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className=" overflow-hidden py-24 lg:py-32">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* ── LEFT: Content ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                bg-primary/10 border border-primary/20
                text-primary text-xs font-bold tracking-widest uppercase mb-6"
            >
              <Heart size={13} />
              About krishokSheba
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: 0.1,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-4xl lg:text-5xl font-extrabold text-foreground
                leading-tight tracking-tight mb-6"
            >
              Tools for a changing field
              <br />
              <span className="text-primary">              Made for Bangladesh&apos;s growers</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="space-y-4 text-muted-foreground text-base leading-relaxed mb-10"
            >
              <p>
                Farming decisions are shaped by weather, soil, timing, and access
                to buyers. Useful information can be difficult to bring together
                when it is spread across many places.
              </p>
              <p>
                krishokSheba brings crop listings, farm-planning tools, local
                weather information, and buyer connections into one digital
                workspace for growers, buyers, and agriculture learners.
              </p>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="grid grid-cols-2 gap-3 mb-10"
            >
              {VALUES.map((v, i) => {
                const Icon = v.icon;

                return (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
                    className="bg-card border border-border rounded-2xl p-4
        hover:border-primary/30 hover:shadow-md transition-all duration-300 group"
                  >
                    <div
                      className="w-9 h-9 rounded-xl bg-primary/10 
        flex items-center justify-center mb-3
        group-hover:scale-110 transition-transform duration-200"
                    >
                      <Icon size={18} className="text-primary" />
                    </div>

                    <h4
                      className="text-foreground font-bold text-sm mb-1
        group-hover:text-primary transition-colors duration-200"
                    >
                      {v.title}
                    </h4>

                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {v.desc}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>

          </div>

          {/* ── RIGHT: Image collage ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main large image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              <Image
                src="/images/home/about-sunflower-farmer.jpg"
                alt="Farmer planting rice"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={90}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t
                from-black/40 via-transparent to-transparent"
              />
            </div>

            {/* Overlapping smaller image — top right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                delay: 0.6,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute -top-6 -right-6 w-48 h-48 lg:w-56 lg:h-56
                rounded-2xl overflow-hidden border-4 border-background shadow-xl"
            >
              <Image
                src="/images/home/about-rice-workers.jpg"
                alt="Agricultural research"
                fill
                className="object-cover object-center"
                sizes="220px"
                quality={85}
              />
            </motion.div>

            {/* Floating mission card */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                delay: 0.8,
                duration: 0.7,
                type: "spring",
                stiffness: 120,
              }}
              className="absolute -bottom-6 -left-6
                bg-primary text-primary-foreground
                rounded-2xl px-6 py-5 shadow-2xl max-w-[220px]"
            >
              <p className="text-2xl font-extrabold leading-none mb-1">
                Our Mission
              </p>
              <p className="text-primary-foreground/75 text-xs leading-relaxed">
                Use the app to organize crop information, outline farm tasks,
                and start conversations with buyers.
              </p>
            </motion.div>

            {/* Decorative dot grid */}
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 opacity-15 pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(circle, #2E317D 1px, transparent 1px)`,
                backgroundSize: "12px 12px",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
