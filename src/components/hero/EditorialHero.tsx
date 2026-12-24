"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import type { WeddingConfig } from "@/config/schema";

interface EditorialHeroProps {
  wedding: WeddingConfig;
  guestName: string | null;
  revealed: boolean;
}

export function EditorialHero({
  wedding,
  guestName,
  revealed,
}: EditorialHeroProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const stagger = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
          transition: {
            duration: 0.75,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full bg-[var(--bg-canvas)] overflow-hidden"
    >
      {/* MOBILE & TABLET (< 1024px): Full-bleed 100dvh Vogue Magazine Cover */}
      <div className="lg:hidden relative min-h-[100dvh] w-full flex flex-col justify-between">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={wedding.hero.coverImage.src}
            alt={wedding.hero.coverImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "50% 20%" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(23,20,18,0.46) 0%, rgba(23,20,18,0.04) 24%, rgba(23,20,18,0.06) 46%, rgba(23,20,18,0.82) 76%, rgba(23,20,18,0.94) 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Masthead top bar — keeps couple faces completely clear in upper-middle band */}
        <motion.div
          {...stagger(0.1)}
          className="relative z-10 pt-20 px-5 text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#FAF7F2]/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">
            {wedding.hero.issueLabel}
          </p>
          {guestName ? (
            <p className="mt-2 inline-block px-3.5 py-1 rounded-full bg-[#171412]/55 backdrop-blur-sm border border-[#C5A46D]/50 text-xs text-[#FAF7F2]">
              {wedding.invitation.salutationPrefix} {guestName}
            </p>
          ) : null}
        </motion.div>

        {/* Lower-Third Editorial Masthead Typography */}
        <div className="relative z-10 px-6 pb-16 pt-28 text-center text-[#FAF7F2]">
          <motion.p
            {...stagger(0.2)}
            className="text-xs font-medium tracking-[0.24em] uppercase text-[#EFE0C2] tabular-nums"
          >
            {wedding.couple.weddingDateDisplay} · {wedding.couple.weddingLocationShort}
          </motion.p>

          <motion.h1
            {...stagger(0.32)}
            className="font-display font-normal leading-[1.18] mt-2.5 tracking-[0.02em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] flex flex-wrap items-baseline justify-center gap-x-2.5"
            style={{ fontSize: "clamp(2.2rem, 9.2vw, 3.35rem)" }}
          >
            <span className="whitespace-nowrap">{wedding.couple.partnerA.shortName}</span>
            <span className="font-display italic text-2xl sm:text-3xl text-[#E5CCA0]">
              &amp;
            </span>
            <span className="whitespace-nowrap">{wedding.couple.partnerB.shortName}</span>
          </motion.h1>

          <motion.div
            {...stagger(0.42)}
            className="w-12 h-px bg-[#C5A46D]/85 mx-auto my-4"
            aria-hidden="true"
          />

          <motion.blockquote
            {...stagger(0.48)}
            className="font-editorial italic text-[14.5px] leading-[1.7] text-[#FAF7F2]/92 max-w-xs mx-auto"
          >
            “{wedding.hero.openingQuote}”
          </motion.blockquote>

          <motion.div
            {...stagger(0.58)}
            className="mt-6 flex items-center justify-center gap-3"
          >
            <a
              href="#rsvp"
              className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-[4px] bg-[#FAF7F2] text-[#1F1A17] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#F3EDE2] transition-colors shadow-sm"
            >
              Xác Nhận Tham Dự
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-[4px] border border-[#FAF7F2]/75 bg-[#171412]/30 backdrop-blur-xs text-[#FAF7F2] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#FAF7F2]/15 transition-colors"
            >
              Xem Album
            </a>
          </motion.div>

          <motion.a
            {...stagger(0.66)}
            href="#invitation"
            aria-label={wedding.hero.scrollPrompt}
            className="mt-6 inline-flex flex-col items-center gap-1 text-[11px] tracking-[0.18em] uppercase text-[#FAF7F2]/90"
          >
            <span>{wedding.hero.scrollPrompt}</span>
            <ChevronDown className="w-4 h-4 animate-bounce" strokeWidth={1.6} />
          </motion.a>
        </div>
      </div>

      {/* DESKTOP (>= 1024px): Asymmetric 55% / 45% Kinfolk Editorial Spread */}
      <div className="hidden lg:grid lg:grid-cols-12 min-h-[94dvh] max-w-[1440px] mx-auto">
        {/* Left Editorial Typography Column (5 cols -> ~45%) */}
        <div className="col-span-5 flex flex-col justify-between px-12 xl:px-16 pt-28 pb-14 bg-[var(--bg-canvas)] relative">
          <motion.div {...stagger(0.1)} className="space-y-2">
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[var(--accent-brass-text)]">
              {wedding.hero.issueLabel}
            </p>
            {guestName ? (
              <p className="text-sm font-editorial italic text-[var(--ink-secondary)]">
                {wedding.invitation.salutationPrefix}{" "}
                <span className="font-medium not-italic text-[var(--accent-wax)]">
                  {guestName}
                </span>
              </p>
            ) : null}
          </motion.div>

          <div className="my-auto py-8">
            <motion.p
              {...stagger(0.2)}
              className="text-xs font-medium tracking-[0.22em] uppercase text-[var(--ink-muted)] tabular-nums"
            >
              {wedding.couple.weddingDateDisplay} · {wedding.couple.weddingLocationShort}
            </motion.p>

            <motion.h1
              {...stagger(0.3)}
              className="font-display font-normal text-[var(--ink-primary)] leading-[1.18] mt-5 tracking-[0.01em]"
              style={{ fontSize: "clamp(3.25rem, 4.6vw, 4.75rem)" }}
            >
              <span className="block">{wedding.couple.partnerA.shortName}</span>
              <span className="inline-flex items-center gap-4 my-1">
                <span
                  className="w-10 h-px bg-[var(--accent-brass-foil)]"
                  aria-hidden="true"
                />
                <span className="italic text-4xl text-[var(--accent-brass-text)]">
                  &amp;
                </span>
                <span
                  className="w-10 h-px bg-[var(--accent-brass-foil)]"
                  aria-hidden="true"
                />
              </span>
              <span className="block">{wedding.couple.partnerB.shortName}</span>
            </motion.h1>

            <motion.blockquote
              {...stagger(0.45)}
              className="font-editorial italic text-base xl:text-lg leading-[1.8] text-[var(--ink-secondary)] mt-8 max-w-md border-l border-[var(--accent-brass-foil)] pl-5"
            >
              “{wedding.hero.openingQuote}”
            </motion.blockquote>

            <motion.div
              {...stagger(0.55)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#rsvp"
                className="inline-flex items-center justify-center min-h-[46px] px-7 rounded-[4px] bg-[var(--accent-wax)] hover:bg-[var(--accent-wax-hover)] text-[var(--ink-inverse)] text-xs font-medium tracking-[0.14em] uppercase transition-colors"
              >
                Xác Nhận Tham Dự
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center min-h-[46px] px-7 rounded-[4px] border border-[var(--border-input)] hover:border-[var(--ink-primary)] hover:bg-[var(--bg-surface)] text-[var(--ink-primary)] text-xs font-medium tracking-[0.14em] uppercase transition-colors"
              >
                Khám Phá Album
              </a>
            </motion.div>
          </div>

          <motion.a
            {...stagger(0.65)}
            href="#invitation"
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors w-fit"
          >
            <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
            <span>{wedding.hero.scrollPrompt}</span>
          </motion.a>
        </div>

        {/* Right Editorial Framed Portrait Column (7 cols -> ~55%) */}
        <div className="col-span-7 relative pt-24 pb-10 pr-12 xl:pr-16 pl-4 flex items-center">
          <div className="relative w-full h-[80dvh] max-h-[820px] overflow-hidden rounded-[2px] border border-[var(--border-hairline)] shadow-[var(--shadow-card)] bg-[var(--bg-surface)]">
            <motion.div
              style={prefersReduced ? undefined : { y: imageParallaxY }}
              className="relative w-full h-[112%] -top-[6%]"
            >
              <Image
                src={wedding.hero.coverImage.src}
                alt={wedding.hero.coverImage.alt}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
                style={{ objectPosition: wedding.hero.coverImage.focalPoint }}
              />
            </motion.div>

            {/* Discreet archival magazine plate stamp */}
            <div className="absolute bottom-5 left-5 px-3.5 py-2 bg-[#171412]/55 backdrop-blur-sm border border-[#FAF7F2]/20 text-[11px] tracking-[0.2em] uppercase text-[#FAF7F2]">
              {wedding.couple.monogram} · VOL. I
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
