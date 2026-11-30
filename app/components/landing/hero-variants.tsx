"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";

interface HeroProps {
  onLaunch: () => void;
}

const HERO_SUBHEADING =
  "Skip the order books. Cap your budget, pick a risk tier, and swipe blue chips, pre-IPO unicorns, and memes into one basket.";

/**
 * High-res tightly cropped Roaring Bulls mascot (`1024×1024` lossless PNGs,
 * identical silhouette in light and dark modes).
 */
function HeroBull({
  className = "",
  imgClassName = "",
}: {
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={`relative aspect-square w-full ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
      <img
        src="/logo-light.png"
        alt="Roaring Bulls logo"
        className={`pointer-events-none h-full w-full select-none object-contain dark:hidden ${imgClassName}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
      <img
        src="/logo-dark.png"
        alt=""
        aria-hidden="true"
        className={`pointer-events-none hidden h-full w-full select-none object-contain dark:block ${imgClassName}`}
      />
    </div>
  );
}

function HeroCtas({
  onLaunch,
  centered = false,
}: HeroProps & { centered?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row ${
        centered ? "items-center justify-center" : "items-start"
      }`}
    >
      <button
        onClick={onLaunch}
        className="ink-border ink-shadow ink-press inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-sol-green px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-ink sm:w-auto"
      >
        <span>Start Swiping</span>
        <ArrowRight className="h-4 w-4" strokeWidth={3} />
      </button>

      <a
        href="#how-it-works"
        className="ink-border-thin ink-press inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-paper-white px-6 py-3.5 text-sm font-bold text-ink sm:w-auto"
      >
        <span>How It Works</span>
        <ChevronDown className="h-4 w-4" strokeWidth={3} />
      </a>
    </div>
  );
}

function HeroOriginal({ onLaunch }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* halftone patch, top right */}
      <div className="halftone pointer-events-none absolute -right-10 -top-10 h-72 w-72 rotate-12 opacity-20" />
      {/* green blob sticker, left */}
      <div className="pointer-events-none absolute -left-24 top-40 h-64 w-64 rotate-6 rounded-full bg-sol-green opacity-20" />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Headline block */}
          <div className="space-y-8 lg:col-span-7">
            <h1 className="text-4xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              INVEST IN
              <br />
              GLOBAL EQUITIES.
              <br />
              <span className="ink-border ink-shadow inline-block rotate-1 bg-sol-green px-3 pb-1">
                ONE BASKET
              </span>{" "}
              AT A TIME.
            </h1>

            <p className="max-w-xl text-base leading-relaxed sm:text-lg">
              Traditional trading makes investing rigid and boring.
              <strong>Roaring Bulls makes trading fun</strong> by offering a
              fixed-budget, swipe-based basket curation for onchain solana
              stocks.
            </p>

            <div className="flex flex-col items-start gap-4 sm:flex-row">
              <button
                onClick={onLaunch}
                className="ink-border ink-shadow ink-press inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-sol-green px-8 py-4 text-sm font-bold uppercase tracking-wide sm:w-auto"
              >
                <span>Launch Roaring Bulls App</span>
                <ArrowRight className="h-4 w-4" strokeWidth={3} />
              </button>

              <a
                href="#how-it-works"
                className="ink-border-thin ink-press inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-paper-white px-6 py-4 text-sm font-bold sm:w-auto"
              >
                <span>How the Ritual Works</span>
                <ChevronDown className="h-4 w-4" strokeWidth={3} />
              </a>
            </div>
          </div>

          {/* Stamp sticker column */}
          <div className="flex items-center justify-center lg:col-span-5">
            <div className="ink-border ink-shadow-lg w-full max-w-[440px] -rotate-2 bg-paper-white p-6 sm:p-8">
              <div className="aspect-square w-full">
                {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
                <img
                  src="/logo-light.png"
                  alt="Roaring Bulls logo"
                  className="h-full w-full object-contain dark:hidden"
                />
                {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
                <img
                  src="/logo-dark.png"
                  alt=""
                  aria-hidden="true"
                  className="hidden h-full w-full object-contain dark:block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Feature stickers */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
          {[
            {
              label: "Non-Custodial",
              value: "Email Login via Privy",
              bg: "bg-paper-white",
              tilt: "-rotate-1",
            },
            {
              label: "Execution",
              value: "Atomic Jupiter Swaps",
              bg: "bg-sol-green",
              tilt: "rotate-1",
            },
            {
              label: "Asset Universe",
              value: "3 Curated Risk Tiers",
              bg: "bg-paper-white",
              tilt: "-rotate-1",
            },
            {
              label: "Guardrails",
              value: "Auto Compliance Filter",
              bg: "bg-sol-yellow",
              tilt: "rotate-1",
            },
          ].map((f) => (
            <div
              key={f.label}
              className={`ink-border ink-shadow-sm ${f.bg} ${f.tilt} p-4 transition-transform duration-200 hover:rotate-0`}
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-70">
                {f.label}
              </span>
              <p className="mt-1 text-sm font-bold">{f.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Shared interlocking Anton poster hero used by Plan A (green-only wash, bold
 * centered copy & CTAs) and Plan B (green+yellow wash, split bottom row).
 */
function AtmosphericPosterHero({
  onLaunch,
  greenOnlyLightWash = false,
  centeredFooter = false,
}: HeroProps & {
  greenOnlyLightWash?: boolean;
  centeredFooter?: boolean;
}) {
  const lightGradient = greenOnlyLightWash
    ? "radial-gradient(ellipse 46% 62% at 6% 8%, rgba(20, 241, 149, 0.72) 0%, rgba(20, 241, 149, 0.24) 44%, transparent 76%), radial-gradient(ellipse 38% 52% at 96% 94%, rgba(20, 241, 149, 0.46) 0%, transparent 72%)"
    : "radial-gradient(ellipse 46% 62% at 6% 8%, rgba(20, 241, 149, 0.78) 0%, rgba(255, 210, 63, 0.48) 46%, transparent 78%), radial-gradient(ellipse 38% 52% at 96% 94%, rgba(20, 241, 149, 0.48) 0%, transparent 72%)";

  return (
    <section className="relative flex min-h-[calc(100vh-116px)] flex-col justify-between overflow-hidden">
      {/* Light-mode sweeping directional corner gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 dark:hidden"
        style={{ backgroundImage: lightGradient }}
      />
      {/* Dark-mode sweeping directional corner gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden dark:block"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 62% 68% at 18% 0%, rgba(20, 241, 149, 0.44) 0%, rgba(13, 36, 23, 0.65) 48%, transparent 80%), radial-gradient(ellipse 40% 50% at 96% 94%, rgba(20, 241, 149, 0.18) 0%, transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1780px] flex-1 flex-col justify-between px-[4vw] py-6 sm:py-10 lg:py-12">
        {/* Desktop Interlocking Poster Stage */}
        <div className="my-auto hidden w-full items-center justify-center lg:flex">
          {/* Left: Tall condensed SWIPE / SOLANA (z-10) */}
          <h1 className="relative z-10 shrink-0 font-poster font-normal uppercase leading-[0.84] tracking-[-0.02em] text-ink">
            <span className="block text-[clamp(6.5rem,12.2vw,14.2rem)]">
              SWIPE
            </span>
            <span className="mt-[0.4vw] block pl-[1.8vw] text-[clamp(5.75rem,10.8vw,12.5rem)]">
              SOLANA
            </span>
            <span className="sr-only"> STOCKS.</span>
          </h1>

          {/* Center: Giant unboxed roaring bull interlocking left & right (z-20) */}
          <div className="relative z-20 -ml-[5.2vw] w-[35vw] max-w-[600px] shrink-0 self-center">
            <HeroBull imgClassName="drop-shadow-[0_10px_14px_rgba(17,17,17,0.16)] dark:drop-shadow-[0_14px_26px_rgba(0,0,0,0.95)]" />
          </div>

          {/* Right: Sharp Solana Green STOCKS. ink box interlocking cleanly behind bull chest (z-10) */}
          <div
            aria-hidden="true"
            className="relative z-10 -ml-[6.2vw] mt-[8.2vw] shrink-0 self-center"
          >
            <span className="ink-border ink-shadow inline-block whitespace-nowrap bg-sol-green py-[0.85vw] pl-[3.2vw] pr-[1.5vw] font-poster text-[clamp(5.25rem,9.9vw,11.4rem)] font-normal uppercase leading-[0.84] tracking-[-0.02em] text-ink">
              STOCKS.
            </span>
          </div>
        </div>

        {/* Mobile / Tablet Stacked Poster Stage */}
        <div className="my-auto flex flex-col gap-4 lg:hidden">
          <h1 className="font-poster font-normal uppercase leading-[0.86] tracking-[-0.02em] text-ink">
            <span className="block text-[clamp(4rem,17vw,6.5rem)]">
              SWIPE
            </span>
            <span className="mt-1 block text-[clamp(3.5rem,15vw,5.75rem)]">
              SOLANA
            </span>
            <span className="ink-border ink-shadow-sm mt-2.5 inline-block bg-sol-green px-4 py-1.5 text-[clamp(3rem,13vw,5rem)] text-ink">
              STOCKS.
            </span>
          </h1>

          <div className="mx-auto w-full max-w-[290px] sm:max-w-[360px]">
            <HeroBull imgClassName="drop-shadow-[0_10px_14px_rgba(17,17,17,0.16)] dark:drop-shadow-[0_14px_24px_rgba(0,0,0,0.95)]" />
          </div>
        </div>

        {/* Bottom anchor: centered (Plan A) or split (Plan B) */}
        {centeredFooter ? (
          <div className="relative z-30 mx-auto mt-6 flex max-w-2xl flex-col items-center gap-5 text-center lg:mt-4">
            <p className="text-base font-bold leading-relaxed text-ink sm:text-lg">
              {HERO_SUBHEADING}
            </p>

            <HeroCtas onLaunch={onLaunch} centered />
          </div>
        ) : (
          <div className="relative z-30 mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mt-4">
            <p className="max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              {HERO_SUBHEADING}
            </p>

            <HeroCtas onLaunch={onLaunch} />
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Plan A — Centered Green-Only Atmospheric Poster Hero (`/?A`)
 * Removes yellow wash, centers bold subheading and CTAs at bottom-center.
 */
function HeroVariantA({ onLaunch }: HeroProps) {
  return (
    <AtmosphericPosterHero
      onLaunch={onLaunch}
      greenOnlyLightWash
      centeredFooter
    />
  );
}

/**
 * Plan B — Original Atmospheric Grid-Break Poster Hero (`/?B`)
 * Preserved with green+yellow wash and split bottom row for side-by-side comparison.
 */
function HeroVariantB({ onLaunch }: HeroProps) {
  return <AtmosphericPosterHero onLaunch={onLaunch} />;
}

/**
 * Plan C — Simple Clean Version (`/?C`)
 * Core fixes only: no bottom feature tags, unboxed big bull, approved copy,
 * zero extra overlays.
 */
function HeroVariantC({ onLaunch }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto flex max-w-6xl items-center px-4 py-14 sm:px-6 sm:py-20 lg:min-h-[calc(100vh-116px)]">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="text-4xl font-bold leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
              SWIPE
              <br />
              SOLANA
              <br />
              <span className="ink-border ink-shadow inline-block rotate-1 bg-sol-green px-3 pb-1 text-ink">
                STOCKS.
              </span>
            </h1>

            <p className="max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              {HERO_SUBHEADING}
            </p>

            <HeroCtas onLaunch={onLaunch} />
          </div>

          <div className="flex items-center justify-center lg:col-span-6">
            <div className="w-full max-w-[540px]">
              <HeroBull />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVariantSwitch({ onLaunch }: HeroProps) {
  const searchParams = useSearchParams();

  if (searchParams.has("A") || searchParams.has("a")) {
    return <HeroVariantA onLaunch={onLaunch} />;
  }
  if (searchParams.has("B") || searchParams.has("b")) {
    return <HeroVariantB onLaunch={onLaunch} />;
  }
  if (searchParams.has("C") || searchParams.has("c")) {
    return <HeroVariantC onLaunch={onLaunch} />;
  }

  return <HeroOriginal onLaunch={onLaunch} />;
}

export function HeroSection({ onLaunch }: HeroProps) {
  return (
    <Suspense fallback={<HeroOriginal onLaunch={onLaunch} />}>
      <HeroVariantSwitch onLaunch={onLaunch} />
    </Suspense>
  );
}
