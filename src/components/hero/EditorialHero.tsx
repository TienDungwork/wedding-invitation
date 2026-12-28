"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import type { WeddingConfig } from "@/config/schema";
import {
  BotanicalCornerFlourish,
  BotanicalSprigDivider,
} from "@/components/ui/BotanicalMotifs";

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
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);

  const stagger = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
          transition: {
            duration: 0.78,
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
      {/* MOBILE & TABLET (< 1024px): Full-viewport 100svh/100dvh Botanical Editorial Magazine Cover */}
      <div className="lg:hidden relative min-h-[100svh] min-h-[100dvh] w-full flex flex-col justify-between">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={wedding.hero.coverImage.src}
            alt={wedding.hero.coverImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: wedding.hero.coverImage.focalPoint }}
          />
          {/* Deep forest editorial scrim — preserves crystal-clear portrait faces while ensuring AAA text contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(24,33,26,0.46) 0%, rgba(24,33,26,0.05) 24%, rgba(24,33,26,0.06) 46%, rgba(24,33,26,0.78) 76%, rgba(24,33,26,0.92) 100%)",
            }}
            aria-hidden="true"
          />
          {/* Subtle inner fine botanical hairline border on full-bleed mobile cover */}
          <div
            className="absolute inset-x-3 top-[calc(3.85rem+env(safe-area-inset-top))] bottom-[calc(0.85rem+env(safe-area-inset-bottom))] border border-[var(--sage-pale)]/30 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Masthead top bar — sits gracefully beneath transparent mobile header, leaving couple faces clear */}
        <motion.div
          {...stagger(0.08)}
          className="relative z-10 pt-[calc(4.5rem+env(safe-area-inset-top))] px-6 text-center"
        >
          <p className="text-[10.5px] font-medium tracking-[0.26em] uppercase text-[var(--warm-white)]/95 drop-shadow-[0_1px_4px_rgba(24,33,26,0.45)]">
            {wedding.hero.issueLabel}
          </p>
          {guestName ? (
            <p className="mt-2 inline-block px-3.5 py-1 rounded-full bg-[var(--bg-scrim)]/60 backdrop-blur-sm border border-[var(--sage-soft)]/55 text-xs text-[var(--warm-white)]">
              {wedding.invitation.salutationPrefix} {guestName}
            </p>
          ) : null}
        </motion.div>

        {/* Lower-Third Editorial Masthead Typography */}
        <div className="relative z-10 px-5 sm:px-6 pb-[calc(4.4rem+env(safe-area-inset-bottom))] pt-20 text-center text-[var(--warm-white)]">
          <motion.p
            {...stagger(0.18)}
            className="text-[11px] font-medium tracking-[0.24em] uppercase text-[var(--sage-pale)] tabular-nums"
          >
            {wedding.couple.weddingDateDisplay} · {wedding.couple.weddingLocationShort}
          </motion.p>

          <motion.h1
            {...stagger(0.3)}
            className="font-display font-normal leading-[1.16] mt-2.5 tracking-[0.02em] drop-shadow-[0_2px_10px_rgba(24,33,26,0.38)] flex flex-wrap items-baseline justify-center gap-x-2.5"
            style={{ fontSize: "clamp(2.25rem, 9.2vw, 3.35rem)" }}
          >
            <span className="whitespace-nowrap">
              {wedding.couple.partnerA.shortName}
            </span>
            <span className="font-display italic text-2xl sm:text-3xl text-[var(--sage-pale)]">
              &amp;
            </span>
            <span className="whitespace-nowrap">
              {wedding.couple.partnerB.shortName}
            </span>
          </motion.h1>

          <motion.div {...stagger(0.4)} className="my-3.5">
            <BotanicalSprigDivider light className="scale-90" />
          </motion.div>

          <motion.blockquote
            {...stagger(0.46)}
            className="font-editorial italic text-[14px] leading-[1.7] text-[var(--warm-white)]/92 max-w-[300px] sm:max-w-sm mx-auto"
          >
            “{wedding.hero.openingQuote}”
          </motion.blockquote>

          <motion.div
            {...stagger(0.56)}
            className="mt-6 flex items-center justify-center gap-2 sm:gap-3"
          >
            <a
              href="#rsvp"
              className="inline-flex items-center justify-center min-h-[44px] px-4 sm:px-6 rounded-[4px] bg-[var(--warm-white)] text-[var(--dark-forest)] text-[11px] sm:text-xs font-medium tracking-[0.11em] sm:tracking-[0.14em] uppercase whitespace-nowrap hover:bg-[var(--warm-ivory)] transition-colors shadow-sm"
            >
              Xác Nhận Tham Dự
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center min-h-[44px] px-4 sm:px-5 rounded-[4px] border border-[var(--sage-pale)]/80 bg-[var(--bg-scrim)]/35 backdrop-blur-xs text-[var(--warm-white)] text-[11px] sm:text-xs font-medium tracking-[0.11em] sm:tracking-[0.14em] uppercase whitespace-nowrap hover:bg-[var(--warm-white)]/15 transition-colors"
            >
              Xem Album
            </a>
          </motion.div>

          <motion.a
            {...stagger(0.64)}
            href="#story"
            aria-label={wedding.hero.scrollPrompt}
            className="mt-5 inline-flex flex-col items-center gap-1 text-[10.5px] tracking-[0.18em] uppercase text-[var(--sage-pale)]/95"
          >
            <span>{wedding.hero.scrollPrompt}</span>
            <ChevronDown className="w-4 h-4 animate-bounce" strokeWidth={1.6} />
          </motion.a>
        </div>
      </div>

      {/* DESKTOP (>= 1024px): Asymmetric Kinfolk Botanical Editorial Spread */}
      <div className="hidden lg:grid lg:grid-cols-12 min-h-[96dvh] max-w-[1440px] mx-auto relative">
        <BotanicalCornerFlourish
          position="top-left"
          className="top-16 opacity-50"
        />

        {/* Left Editorial Typography Column (5 cols -> ~42%) */}
        <div className="col-span-5 flex flex-col justify-between px-12 xl:px-16 pt-28 pb-14 bg-[var(--bg-canvas)] relative z-10">
          <motion.div {...stagger(0.08)} className="space-y-2">
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[var(--muted-olive)]">
              {wedding.hero.issueLabel}
            </p>
            {guestName ? (
              <p className="text-sm font-editorial italic text-[var(--ink-secondary)]">
                {wedding.invitation.salutationPrefix}{" "}
                <span className="font-medium not-italic text-[var(--dark-forest)]">
                  {guestName}
                </span>
              </p>
            ) : null}
          </motion.div>

          <div className="my-auto py-8">
            <motion.p
              {...stagger(0.18)}
              className="text-xs font-medium tracking-[0.22em] uppercase text-[var(--ink-muted)] tabular-nums"
            >
              {wedding.couple.weddingDateDisplay} · {wedding.couple.weddingLocationShort}
            </motion.p>

            <motion.h1
              {...stagger(0.28)}
              className="font-display font-normal text-[var(--ink-primary)] leading-[1.16] mt-5 tracking-[0.01em]"
              style={{ fontSize: "clamp(3.25rem, 4.6vw, 4.75rem)" }}
            >
              <span className="block">{wedding.couple.partnerA.shortName}</span>
              <span className="inline-flex items-center gap-4 my-1.5">
                <span
                  className="w-10 h-px bg-[var(--sage-soft)]"
                  aria-hidden="true"
                />
                <span className="italic text-4xl text-[var(--sage-deep)]">
                  &amp;
                </span>
                <span
                  className="w-10 h-px bg-[var(--sage-soft)]"
                  aria-hidden="true"
                />
              </span>
              <span className="block">{wedding.couple.partnerB.shortName}</span>
            </motion.h1>

            <motion.blockquote
              {...stagger(0.42)}
              className="font-editorial italic text-base xl:text-lg leading-[1.82] text-[var(--ink-secondary)] mt-8 max-w-md border-l-2 border-[var(--sage-soft)] pl-5"
            >
              “{wedding.hero.openingQuote}”
            </motion.blockquote>

            <motion.div
              {...stagger(0.52)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#rsvp"
                className="inline-flex items-center justify-center min-h-[46px] px-7 rounded-[4px] bg-[var(--dark-forest)] hover:bg-[var(--dark-forest-hover)] text-[var(--warm-white)] text-xs font-medium tracking-[0.14em] uppercase transition-colors shadow-xs"
              >
                Xác Nhận Tham Dự
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center min-h-[46px] px-7 rounded-[4px] border border-[var(--border-input)] hover:border-[var(--dark-forest)] hover:bg-[var(--bg-surface)]/55 text-[var(--ink-primary)] text-xs font-medium tracking-[0.14em] uppercase transition-colors"
              >
                Khám Phá Album
              </a>
            </motion.div>
          </div>

          <motion.a
            {...stagger(0.62)}
            href="#story"
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[var(--muted-olive)] hover:text-[var(--dark-forest)] transition-colors w-fit"
          >
            <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
            <span>{wedding.hero.scrollPrompt}</span>
          </motion.a>
        </div>

        {/* Right Editorial Framed Botanical Portrait Column (7 cols -> ~58%) */}
        <div className="col-span-7 relative pt-24 pb-10 pr-12 xl:pr-16 pl-4 flex items-center">
          <div className="relative w-full h-[80dvh] max-h-[820px] p-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] shadow-[var(--shadow-card)] rounded-[3px]">
            <div className="relative w-full h-full overflow-hidden rounded-[2px] bg-[var(--bg-surface)]">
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

              {/* Discreet Sage Green archival magazine plate stamp */}
              <div className="absolute bottom-5 left-5 px-3.5 py-2 bg-[var(--bg-scrim)]/65 backdrop-blur-sm border border-[var(--sage-pale)]/35 text-[11px] tracking-[0.2em] uppercase text-[var(--warm-white)]">
                {wedding.couple.monogram} · SAGE EDITION
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
