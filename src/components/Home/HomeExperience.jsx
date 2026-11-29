"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Brain,
  CalendarDays,
  CloudSun,
  GraduationCap,
  ShoppingBasket,
  Sprout,
} from "lucide-react";

const SLIDES = [
  { src: "/images/home/hero-fields.jpg", label: "hero.slide1" },
  { src: "/images/home/hero-rice-planting.jpg", label: "hero.slide2" },
  { src: "/images/home/hero-harvest.jpg", label: "hero.slide3" },
];

const ROUTES = [
  { icon: Sprout, label: "service.item1Title", href: "/farmer" },
  { icon: ShoppingBasket, label: "service.item2Title", href: "/buyer" },
  { icon: Brain, label: "service.item3Title", href: "/smart-ai-chatbot" },
  { icon: CloudSun, label: "service.item4Title", href: "/farmer/weather" },
  { icon: GraduationCap, label: "service.item5Title", href: "/register" },
];

const TRADE_STEPS = [
  ["how.step1Title", "how.step1Desc"],
  ["how.step2Title", "how.step2Desc"],
  ["how.step3Title", "how.step3Desc"],
];

function Eyebrow({ children, light = false }) {
  return (
    <p
      className={`mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
        light ? "text-[#F3BD55]" : "text-[#52775D]"
      }`}
    >
      <span className="h-px w-7 bg-current" />
      {children}
    </p>
  );
}

function Hero() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setInterval(
      () => setActiveSlide((current) => (current + 1) % SLIDES.length),
      7000,
    );
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section className="relative overflow-hidden bg-[#15372F] text-[#F8F5EA]">
      <div className="pointer-events-none absolute -left-44 top-24 h-[34rem] w-[34rem] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -left-28 top-40 h-[27rem] w-[27rem] rounded-full border border-white/[0.06]" />
      <div className="relative mx-auto grid min-h-[min(820px,100svh)] max-w-[1480px] items-center gap-10 px-5 pb-12 pt-28 sm:px-8 lg:grid-cols-[1fr_1.08fr] lg:gap-12 lg:px-12 lg:pb-16 lg:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-2xl lg:py-12"
        >
          <Eyebrow light>{t("hero.tag")}</Eyebrow>
          <h1 className="max-w-[15ch] text-[clamp(2.8rem,5vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.055em]">
            {t("hero.title1")}{" "}
            <span className="text-[#F3BD55]">{t("hero.title2")}</span>{" "}
            {t("hero.title3")}{" "}
            <span className="text-[#F3BD55]">{t("hero.title4")}</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
            {t("hero.subtitle")}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/crops"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F3BD55] px-6 text-sm font-bold text-[#1C3027] transition hover:bg-[#FFD477]"
            >
              {t("hero.ctaExplore")}
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/smart-ai-chatbot"
              className="inline-flex min-h-12 items-center gap-3 rounded-full border border-white/25 px-6 text-sm font-bold text-white transition hover:border-white/60 hover:bg-white/10"
            >
              {t("hero.ctaAi")}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <div className="relative min-w-0">
          <div className="absolute -right-3 -top-3 z-10 hidden h-24 w-24 rounded-full border border-[#F3BD55]/60 lg:block" />
          <div className="relative h-[360px] overflow-hidden rounded-[2rem] sm:h-[480px] lg:h-[min(56vh,560px)] lg:min-h-[480px] lg:rounded-[2.5rem]">
            <AnimatePresence initial={false}>
              <motion.div
                key={SLIDES[activeSlide].src}
                initial={{ opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.8 }}
                className="absolute inset-0"
              >
                <Image
                  src={SLIDES[activeSlide].src}
                  alt=""
                  fill
                  priority={activeSlide === 0}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#101E17]/75 via-transparent to-[#101E17]/10" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 sm:p-8">
              <div>
                <p className="max-w-xs text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {t(SLIDES[activeSlide].label)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5" aria-label="Hero slides">
                {SLIDES.map((slide, index) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`${t("hero.slide" + (index + 1))}`}
                    aria-pressed={activeSlide === index}
                    className="flex h-8 items-center justify-center px-1"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeSlide === index ? "w-7 bg-[#F3BD55]" : "w-2 bg-white/55"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-[#F4F0E3] text-[#19372F] shadow-lg">
            {[["hero.bottom1", Sprout], ["hero.bottom2", ShoppingBasket]].map(
              ([label, Icon], index) => (
                <div
                  key={label}
                  className={`flex min-h-16 items-center gap-3 px-4 py-3 sm:px-5 ${
                    index === 1 ? "border-l border-[#19372F]/10" : ""
                  }`}
                >
                  <Icon size={18} className="shrink-0 text-[#66836A]" />
                  <span className="text-xs font-bold leading-snug sm:text-sm">
                    {t(label)}
                  </span>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function RouteRail() {
  const { t } = useTranslation();
  return (
    <nav aria-label={t("service.label")} className="bg-[#EAE5D7]">
      <div className="mx-auto grid max-w-[1480px] grid-cols-2 divide-x divide-[#19372F]/10 px-5 sm:grid-cols-3 lg:grid-cols-5 lg:px-12">
        {ROUTES.map(({ icon: Icon, label, href }, index) => (
          <Link
            key={label}
            href={href}
            className={`group flex min-h-24 items-center gap-3 border-b border-[#19372F]/10 px-3 py-5 transition hover:bg-white/50 sm:px-5 lg:border-b-0 ${
              index === ROUTES.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <Icon size={20} className="shrink-0 text-[#4F755B] transition-transform group-hover:-translate-y-1" />
            <span className="text-xs font-bold leading-snug text-[#223B30] sm:text-sm">{t(label)}</span>
            <ArrowUpRight size={14} className="ml-auto shrink-0 text-[#7D8B7C] opacity-0 transition group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </nav>
  );
}

function AudienceSection() {
  const { t } = useTranslation();
  return (
    <section className="bg-[#F7F5ED] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>{t("service.label")}</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-[#19372F] sm:text-5xl lg:text-6xl">
              {t("service.title1")} <span className="text-[#66836A]">{t("service.title2")}</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#68736A] sm:text-base sm:leading-7">{t("service.subtitle")}</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
          <article className="group relative min-h-[480px] overflow-hidden rounded-[2rem] bg-[#19372F] lg:col-span-7">
            <Image
              src="/images/home/farmer-harvest.jpg"
              alt="Farmer working in a rice field"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10261F]/95 via-[#10261F]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <Eyebrow light>{t("farmer.label")}</Eyebrow>
              <h3 className="max-w-xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {t("farmer.title1")} <span className="text-[#F3BD55]">{t("farmer.title2")}</span>
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/70 sm:text-base sm:leading-7">{t("farmer.subtitle")}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[1, 2, 3, 4].map((number) => (
                  <span key={number} className="rounded-full border border-white/20 bg-black/15 px-3 py-2 text-xs font-semibold text-white/85 backdrop-blur-sm">
                    {t(`farmer.feature${number}Title`)}
                  </span>
                ))}
              </div>
              <Link href="/farmer" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#F3BD55] hover:text-white">
                {t("how.cta")} <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-[2rem] bg-[#E8E2D2] lg:col-span-5 lg:grid-rows-[1fr_auto]">
            <div className="relative min-h-[230px] lg:min-h-[280px]">
              <Image
                src="/images/home/buyer-market.jpg"
                alt="Fresh produce at a farmers market"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-[#F7F5ED] px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#45684E]">
                {t("buyer.label")}
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-[#19372F] sm:text-4xl">
                {t("buyer.title1")} <span className="text-[#66836A]">{t("buyer.title2")}</span>
              </h3>
              <p className="mt-4 text-sm leading-6 text-[#68736A]">{t("buyer.subtitle")}</p>
              <div className="mt-5 space-y-2">
                {[1, 2, 3].map((number) => (
                  <div key={number} className="flex items-center gap-2 text-sm font-semibold text-[#385441]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D99D35]" />
                    {t(`buyer.feature${number}Title`)}
                  </div>
                ))}
              </div>
              <Link href="/buyer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#19372F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#315847]">
                {t("buyer.cta")} <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ToolsSection() {
  const { t } = useTranslation();
  const tools = [
    {
      icon: Brain,
      label: "ai.label",
      title: ["ai.title1", "ai.title2"],
      desc: "ai.subtitle",
      cta: "ai.cta",
      href: "/smart-ai-chatbot",
      tone: "dark",
      art: <div className="mt-8 space-y-3"><div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-[#F3BD55] px-4 py-3 text-xs font-semibold text-[#19372F]">{t("ai.chat1")}</div><div className="max-w-[90%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/10 px-4 py-3 text-xs leading-5 text-white/75">{t("ai.chat2")}</div></div>,
    },
    {
      icon: CalendarDays,
      label: "planner.label",
      title: ["planner.title1", "planner.title2"],
      desc: "planner.subtitle",
      cta: "planner.cta",
      href: "/planner",
      tone: "light",
      art: <div className="mt-8 grid grid-cols-3 gap-2"><div className="col-span-2 rounded-2xl bg-white/70 p-4"><p className="text-[10px] font-bold uppercase tracking-wider text-[#738270]">{t("planner.step1Title")}</p><p className="mt-2 text-sm font-bold text-[#244537]">{t("planner.step2Title")}</p></div><div className="grid place-items-center rounded-2xl bg-[#F3BD55] text-[#19372F]"><Sprout size={24} /></div><div className="col-span-3 h-2 overflow-hidden rounded-full bg-[#19372F]/10"><div className="h-full w-2/3 rounded-full bg-[#66836A]" /></div></div>,
    },
    {
      icon: CloudSun,
      label: "weather.label",
      title: ["weather.title1", "weather.title2"],
      desc: "weather.subtitle",
      cta: "weather.cta",
      href: "/farmer/weather",
      tone: "image",
      art: <div className="mt-8 flex items-end justify-between border-t border-white/20 pt-5"><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">{t("weather.exampleLocation")}</p><p className="mt-1 text-5xl font-extrabold text-white">32°</p></div><div className="pb-2 text-right"><CloudSun size={35} className="ml-auto text-[#F3BD55]" /><p className="mt-2 text-sm text-white/80">{t("weather.sunny")}</p></div></div>,
    },
  ];

  return (
    <section className="bg-[#EAE5D7] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <Eyebrow>{t("stats.title")}</Eyebrow>
          <h2 className="text-4xl font-extrabold tracking-tight text-[#19372F] sm:text-5xl">{t("service.title1")} <span className="text-[#66836A]">{t("service.title2")}</span></h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            const isDark = tool.tone === "dark";
            const isImage = tool.tone === "image";
            return (
              <motion.article
                key={tool.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className={`relative flex min-h-[420px] flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-8 ${
                  isDark
                    ? "bg-[#19372F] text-white"
                    : isImage
                      ? "bg-[#263C38] text-white"
                      : "bg-[#F7F5ED] text-[#19372F]"
                }`}
              >
                {isImage && (
                  <>
                    <Image src="/images/home/weather-storm.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                    <div className="absolute inset-0 bg-[#12251F]/75" />
                  </>
                )}
                <div className="relative z-10 flex h-full flex-1 flex-col">
                  <div className="flex items-start justify-between">
                    <div className={`grid h-12 w-12 place-items-center rounded-2xl ${isDark || isImage ? "bg-white/10 text-[#F3BD55]" : "bg-[#E9E3D3] text-[#52775D]"}`}>
                      <Icon size={22} />
                    </div>
                    <span className={`text-xs font-bold tracking-[0.18em] ${isDark || isImage ? "text-white/35" : "text-[#778477]"}`}>0{index + 1}</span>
                  </div>
                  <p className={`mt-7 text-[10px] font-bold uppercase tracking-[0.2em] ${isDark || isImage ? "text-[#F3BD55]" : "text-[#66836A]"}`}>{t(tool.label)}</p>
                  <h3 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight">
                    {t(tool.title[0])}<br /><span className={isDark || isImage ? "text-[#F3BD55]" : "text-[#66836A]"}>{t(tool.title[1])}</span>
                  </h3>
                  <p className={`mt-4 text-sm leading-6 ${isDark || isImage ? "text-white/65" : "text-[#68736A]"}`}>{t(tool.desc)}</p>
                  {tool.art}
                  <Link href={tool.href} className={`mt-7 inline-flex items-center gap-2 text-sm font-bold ${isDark || isImage ? "text-[#F3BD55]" : "text-[#315847]"} hover:gap-3`}>
                    {t(tool.cta)} <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TradeFlow() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden bg-[#19372F] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12">
      <div className="pointer-events-none absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full border border-white/[0.07]" />
      <div className="relative mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <Eyebrow light>{t("how.label")}</Eyebrow>
          <h2 className="max-w-lg text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {t("how.title1")} <span className="text-[#F3BD55]">{t("how.title2")}</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-white/60 sm:text-base sm:leading-7">{t("how.subtitle")}</p>
          <Link href="/crops" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#F3BD55] hover:text-white">
            {t("how.cta")} <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="grid gap-0 sm:grid-cols-3">
          {TRADE_STEPS.map(([title, desc], index) => (
            <div key={title} className="relative border-l border-white/20 py-2 pl-5 sm:border-l-0 sm:border-t sm:pl-0 sm:pt-6 sm:pr-5">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-[#F3BD55] sm:-top-[5px] sm:left-0" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F3BD55]">{t("how.stepLabel")} 0{index + 1}</p>
              <h3 className="mt-4 text-xl font-bold leading-snug">{t(title)}</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">{t(desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommunityAndClose() {
  const { t } = useTranslation();
  return (
    <>
      <section className="bg-[#F7F5ED] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1320px] overflow-hidden rounded-[2rem] bg-[#E7E1D2] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative min-h-[300px] lg:min-h-[460px]">
            <Image src="/images/home/student-greenhouse.jpg" alt="Student exploring plants in a greenhouse" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19372F]/60 to-transparent lg:bg-gradient-to-r" />
            <div className="absolute bottom-5 left-5 rounded-full bg-[#F7F5ED] px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#45684E] sm:bottom-7 sm:left-7">
              {t("student.imageBadge")}
            </div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
            <Eyebrow>{t("student.label")}</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#19372F] sm:text-5xl">
              {t("student.title1")} <span className="text-[#66836A]">{t("student.title2")}</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#68736A]">{t("student.subtitle")}</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[1, 2, 3, 4].map((number) => (
                <div key={number} className="flex gap-3 border-t border-[#19372F]/15 py-3">
                  <span className="mt-0.5 text-xs font-bold text-[#B47C26]">0{number}</span>
                  <div>
                    <p className="text-sm font-bold text-[#284637]">{t(`student.feature${number}Title`)}</p>
                    <p className="mt-1 text-xs leading-5 text-[#68736A]">{t(`student.feature${number}Desc`)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-[#19372F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#315847]">
                {t("student.cta")} <ArrowUpRight size={16} />
              </Link>
              <Link href="/news" className="inline-flex items-center gap-2 rounded-full border border-[#19372F]/25 px-5 py-3 text-sm font-bold text-[#284637] transition hover:bg-white/50">
                {t("news.cta")} <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5ED] px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="relative mx-auto flex max-w-[1320px] flex-col justify-between gap-8 overflow-hidden rounded-[2rem] bg-[#DDA33D] p-7 sm:p-10 lg:flex-row lg:items-center lg:p-14">
          <div className="pointer-events-none absolute -right-10 -top-28 h-72 w-72 rounded-full border border-[#19372F]/15" />
          <div className="relative max-w-2xl">
            <Eyebrow>{t("about.label")}</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#19372F] sm:text-5xl">
              {t("about.title1")} <span className="text-[#F7F5ED]">{t("about.title2")}</span>
            </h2>
          </div>
          <div className="relative flex shrink-0 flex-wrap gap-3">
            <Link href="/about" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#19372F] px-6 text-sm font-bold text-white transition hover:bg-[#315847]">
              {t("about.label")} <ArrowUpRight size={16} />
            </Link>
            <Link href="/register" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#19372F]/30 px-6 text-sm font-bold text-[#19372F] transition hover:bg-white/30">
              {t("how.cta")} <ArrowDownRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function HomeExperience() {
  return (
    <>
      <Hero />
      <RouteRail />
      <AudienceSection />
      <ToolsSection />
      <TradeFlow />
      <CommunityAndClose />
    </>
  );
}
