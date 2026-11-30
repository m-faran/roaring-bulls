"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useBasket } from "@/app/lib/store/basket-context";
import { RiskTier } from "@/app/lib/data/stocks-catalog";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";

const TICKER_ITEMS = [
  "TSLAx +14.85%",
  "NVDAx +28.40%",
  "SPACEX +22.40%",
  "OPENAI +35.80%",
  "NVDAAPE +98.40%",
  "AAPLx +6.12%",
  "SPYx +9.77%",
  "STONK +41.03%",
];

export function LandingPage() {
  const router = useRouter();
  const { setActiveTab, setRiskTier, setIsPortfolioOpen } = useBasket();

  // Mini interactive demo state on the landing page
  const [demoBudget, setDemoBudget] = useState(1.0);
  const [demoBasket, setDemoBasket] = useState<string[]>([]);
  const [demoCardIndex, setDemoCardIndex] = useState(0);

  const demoAssets = [
    {
      ticker: "SPACEX",
      name: "SpaceX (T-SpaceX)",
      tier: "Balanced • Pre-IPO",
      price: "$112.50",
      change: "+22.4%",
      logo: "https://unavatar.io/spacex.com",
    },
    {
      ticker: "TSLAx",
      name: "Tesla, Inc.",
      tier: "Conservative • Blue Chip",
      price: "$242.84",
      change: "+14.8%",
      logo: "https://unavatar.io/tesla.com",
    },
    {
      ticker: "OPENAI",
      name: "OpenAI (T-OpenAI)",
      tier: "Balanced • Pre-IPO",
      price: "$157.00",
      change: "+35.8%",
      logo: "https://unavatar.io/openai.com",
    },
    {
      ticker: "NVDAAPE",
      name: "Nvidia Ape (StonkFun)",
      tier: "Degen • Meme Paired",
      price: "$0.0145",
      change: "+98.4%",
      logo: "https://unavatar.io/nvidia.com",
    },
  ];

  const handleDemoSwipe = (dir: "left" | "right") => {
    const asset = demoAssets[demoCardIndex % demoAssets.length];
    if (dir === "right" && demoBudget >= 0.1) {
      setDemoBudget((b) => Math.max(0, Math.round((b - 0.1) * 100) / 100));
      setDemoBasket((prev) =>
        prev.includes(asset.ticker) ? prev : [...prev, asset.ticker]
      );
    }
    setDemoCardIndex((i) => i + 1);
  };

  const handleLaunchApp = () => {
    setActiveTab("app");
  };

  const currentDemoAsset = demoAssets[demoCardIndex % demoAssets.length];

  return (
    <div className="paper-texture w-full text-ink selection:bg-sol-yellow selection:text-ink">
      {/* ============ TICKER MARQUEE ============ */}
      <div className="overflow-hidden border-b-[3px] border-ink bg-ink py-2">
        <div className="ticker-track font-mono text-xs font-bold uppercase tracking-wider text-paper">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {TICKER_ITEMS.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="mx-6 flex items-center gap-2"
                >
                  <span className="inline-block h-2 w-2 bg-sol-green" />
                  {item}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ============ HERO ============ */}
      <section className="relative flex flex-col justify-between overflow-hidden md:min-h-[min(calc(100svh-116px),840px)]">
        {/* Light-mode green-only directional corner wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 dark:hidden"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 46% 62% at 6% 8%, rgba(20, 241, 149, 0.72) 0%, rgba(20, 241, 149, 0.24) 44%, transparent 76%), radial-gradient(ellipse 38% 52% at 96% 94%, rgba(20, 241, 149, 0.46) 0%, transparent 72%)",
          }}
        />
        {/* Dark-mode green directional corner wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden dark:block"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 62% 68% at 18% 0%, rgba(20, 241, 149, 0.44) 0%, rgba(13, 36, 23, 0.65) 48%, transparent 80%), radial-gradient(ellipse 40% 50% at 96% 94%, rgba(20, 241, 149, 0.18) 0%, transparent 74%)",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1780px] flex-1 flex-col justify-between px-4 pb-8 pt-6 sm:px-[4vw] md:py-10 lg:py-12">
          {/* Desktop & Tablet / Android Desktop Mode (md+) Interlocking Poster Stage */}
          <div className="my-auto hidden w-full items-center justify-center md:flex">
            {/* Left: Tall condensed SWIPE / SOLANA */}
            <h1 className="relative z-10 shrink-0 font-poster font-normal uppercase leading-[0.84] tracking-[-0.02em] text-ink">
              <span className="block text-[clamp(3.6rem,12.2vw,14.2rem)]">
                SWIPE
              </span>
              <span className="mt-[0.4vw] block pl-[1.8vw] text-[clamp(3.2rem,10.8vw,12.5rem)]">
                SOLANA
              </span>
              <span className="sr-only"> STOCKS.</span>
            </h1>

            {/* Center: Giant unboxed roaring bull interlocking left & right */}
            <div className="relative z-20 -ml-[5.2vw] w-[35vw] max-w-[600px] shrink-0 self-center">
              <div className="relative aspect-square w-full">
                {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
                <img
                  src="/logo-light.png"
                  alt="Roaring Bulls logo"
                  className="pointer-events-none h-full w-full select-none object-contain drop-shadow-[0_10px_14px_rgba(17,17,17,0.16)] dark:hidden"
                />
                {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
                <img
                  src="/logo-dark.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none hidden h-full w-full select-none object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.95)] dark:block"
                />
              </div>
            </div>

            {/* Right: Sharp Solana Green STOCKS. ink box kissing bull chest */}
            <div
              aria-hidden="true"
              className="relative z-10 -ml-[6.2vw] mt-[8.2vw] shrink-0 self-center"
            >
              <span className="ink-border ink-shadow inline-block whitespace-nowrap bg-sol-green py-[0.85vw] pl-[3.2vw] pr-[1.5vw] font-poster text-[clamp(2.9rem,9.9vw,11.4rem)] font-normal uppercase leading-[0.84] tracking-[-0.02em] text-ink">
                STOCKS.
              </span>
            </div>
          </div>

          {/* Mobile (< md) Tight Centered Poster Lockup */}
          <div className="my-auto flex flex-col items-center text-center md:hidden">
            <h1 className="font-poster font-normal uppercase tracking-[-0.02em] text-ink">
              <span className="block text-[clamp(2.8rem,13.5vw,4.5rem)] leading-[0.88]">
                SWIPE SOLANA
              </span>
              <span className="ink-border ink-shadow-sm mt-2 inline-block -rotate-1 bg-sol-green px-4 py-1 text-[clamp(2.75rem,13vw,4.25rem)] leading-[0.86] text-ink">
                STOCKS.
              </span>
            </h1>

            <div className="mt-3 w-[225px] sm:w-[270px]">
              <div className="relative aspect-square w-full">
                {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
                <img
                  src="/logo-light.png"
                  alt="Roaring Bulls logo"
                  className="pointer-events-none h-full w-full select-none object-contain drop-shadow-[0_10px_14px_rgba(17,17,17,0.16)] dark:hidden"
                />
                {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset */}
                <img
                  src="/logo-dark.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none hidden h-full w-full select-none object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.95)] dark:block"
                />
              </div>
            </div>
          </div>

          {/* Centered bold subheading & CTAs */}
          <div className="relative z-30 mx-auto mt-4 flex max-w-2xl flex-col items-center gap-4 text-center md:mt-4 md:gap-5">
            <p className="text-sm font-bold leading-snug text-ink sm:text-base sm:leading-relaxed lg:text-lg">
              Skip the order books. Cap your budget, pick a risk tier, and
              swipe blue chips, pre-IPO unicorns, and memes into one basket.
            </p>

            <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <button
                onClick={handleLaunchApp}
                className="ink-border ink-shadow ink-press inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 bg-sol-green px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-ink sm:w-auto"
              >
                <span>Start Swiping</span>
                <ArrowRight className="h-4 w-4" strokeWidth={3} />
              </button>

              <a
                href="#how-it-works"
                className="ink-border-thin ink-press inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 bg-paper-white px-6 py-3 text-sm font-bold text-ink sm:w-auto sm:py-3.5"
              >
                <span>How It Works</span>
                <ChevronDown className="h-4 w-4" strokeWidth={3} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ INTERACTIVE DEMO: paper ticket ============ */}
      <section id="demo-ticket" className="border-y-[3px] border-ink bg-paper-deep">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: copy */}
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-poster text-4xl font-normal uppercase leading-[0.95] tracking-[-0.01em] sm:text-5xl">
                No complex order books. Just set a budget and swipe.
              </h2>
              <p className="max-w-lg leading-relaxed">
                Define the boundaries of your investment session: your budget
                (e.g. 1 SOL or $50), your amount per swipe (e.g. 0.1 SOL or $5),
                and your risk tier. Then start swiping.
              </p>

              <div className="space-y-2.5 pt-1 text-sm leading-relaxed">
                <div>
                  <strong>Swipe Right:</strong> Allocates a fixed amount and
                  locks into basket
                </div>
                <div>
                  <strong>Swipe Left:</strong> Skips to the next token in the
                  curated deck
                </div>
                <div>
                  <strong>Budget Lock:</strong> You can never exceed your
                  pre-set session boundary
                </div>
              </div>
            </div>

            {/* Right: paper ticket demo */}
            <div className="flex flex-col items-center justify-center lg:col-span-6">
              <div className="ink-border ink-shadow-lg w-full max-w-sm bg-paper-white">
                {/* Ticket stub header */}
                <div className="flex items-center justify-between border-b-[3px] border-ink bg-ink px-4 py-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-paper">
                    Roaring Bulls • Demo Ticket
                  </span>
                  <span className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-sol-green" />
                  </span>
                </div>

                <div className="space-y-4 p-5">
                  {/* Budget row */}
                  <div className="flex items-center justify-between border-b-2 border-dashed border-ink pb-3 font-mono text-xs">
                    <span className="uppercase tracking-wider">
                      Session Budget:
                    </span>
                    <span className="font-bold tabular-nums">
                      {demoBudget.toFixed(2)} SOL LEFT
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="ink-border-thin ink-shadow-sm bg-paper p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="ink-border-thin flex h-10 w-10 items-center justify-center overflow-hidden bg-paper-white p-1">
                          <img
                            src={currentDemoAsset.logo}
                            alt={currentDemoAsset.name}
                            className="h-full w-full rounded-sm object-contain"
                          />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold">
                            {currentDemoAsset.name}
                          </h4>
                          <p className="font-mono text-[10px] font-bold uppercase opacity-60">
                            {currentDemoAsset.ticker}
                          </p>
                        </div>
                      </div>
                      <span className="ink-border-thin bg-sol-green px-2 py-0.5 font-mono text-xs font-bold">
                        0.1 SOL
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t-2 border-dashed border-ink pt-2 font-mono text-xs">
                      <span className="uppercase opacity-70">
                        {currentDemoAsset.tier}
                      </span>
                      <span className="font-bold">
                        {currentDemoAsset.change} (3M)
                      </span>
                    </div>
                  </div>

                  {/* Interactive taps */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleDemoSwipe("left")}
                      className="ink-border ink-shadow-sm ink-press flex cursor-pointer items-center justify-center gap-1.5 bg-sol-pink py-2.5 text-xs font-bold uppercase tracking-wide text-[#111111]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" strokeWidth={3} />
                      <span>Skip</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDemoSwipe("right")}
                      className="ink-border ink-shadow-sm ink-press flex cursor-pointer items-center justify-center gap-1.5 bg-sol-green py-2.5 text-xs font-bold uppercase tracking-wide text-[#111111]"
                    >
                      <span>Add (0.1 SOL)</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={3} />
                    </button>
                  </div>

                  {/* Demo Basket status */}
                  <div className="text-center font-mono text-[11px] uppercase tracking-wide">
                    <span className="opacity-70">Basket: </span>
                    <strong>
                      {demoBasket.length > 0
                        ? demoBasket.join(", ")
                        : "Empty (Tap Add)"}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ THE 3-STEP RITUAL ============ */}
      <section id="how-it-works" className="relative">
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-20 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-poster text-4xl font-normal uppercase leading-[0.95] tracking-[-0.01em] sm:text-5xl">
              How the Roaring Bulls Ritual Works
            </h2>
            <p className="text-ink-soft">
              A frictionless investing ritual engineered from the ground up for
              modern retail.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Set Your Boundaries",
                body: (
                  <>
                    Start by choosing your quote currency (SOL or USDC), total
                    session budget, allocation per swipe, and risk tier
                    (Conservative, Balanced, or Degen). Your parameters define
                    the guardrails and automatically curate the deck.
                  </>
                ),
              },
              {
                num: "02",
                title: "The Swipe Discovery",
                body: (
                  <>
                    Swipe right to allocate your fixed slice to an asset. Swipe
                    left to skip it. Every decision stays safely within your
                    budget while remaining capital updates live. Zero math
                    anxiety, zero spreadsheet friction.
                  </>
                ),
              },
              {
                num: "03",
                title: "1-Click Atomic Execution",
                body: (
                  <>
                    Select your execution method: <strong>Buy Now</strong>{" "}
                    (instant basket execution), <strong>Recurring SIP</strong>{" "}
                    (Jupiter DCA program), or <strong>Limit Order</strong> (dip
                    trigger). All required swaps are packaged into a single
                    atomic transaction routed through Jupiter.
                  </>
                ),
              },
            ].map((step) => (
              <div
                key={step.num}
                className="ink-border ink-shadow space-y-4 bg-paper-white p-6"
              >
                <div className="ink-border-thin flex h-12 w-12 items-center justify-center bg-ink font-mono text-lg font-bold text-paper">
                  {step.num}
                </div>
                <h3 className="font-sans text-xl font-extrabold tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-80">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3 RISK-TIERED ASSET MODES ============ */}
      <section className="border-y-[3px] border-ink bg-paper-deep">
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-20 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-poster text-4xl font-normal uppercase leading-[0.95] tracking-[-0.01em] sm:text-5xl">
              Three Risk-Tiered Asset Modes
            </h2>
            <p className="text-ink-soft">
              Seamlessly switch between public blue chips, pre-IPO unicorns, and
              equity-paired memecoins.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                badge: "Conservative Tier",
                badgeClass: "bg-sol-green text-[#111111]",
                source: "Backed xStocks",
                title: "Public Blue Chips & ETFs",
                body: "1:1 tokenized tracker certificates for public equities held in Swiss custody with 24/7 DeFi composability.",
                tickers: ["TSLAx", "NVDAx", "AAPLx", "SPYx", "COINx"],
                foot: "Low volatility • Audited custodial backing",
              },
              {
                badge: "Balanced Tier",
                badgeClass: "bg-ink text-paper",
                source: "PreStocks & Tessera",
                title: "Pre-IPO Unicorns",
                body: "Private equity exposure via Cayman SPVs backed by on-chain Chainlink Proof-of-Reserve.",
                tickers: ["SpaceX", "OpenAI", "Anthropic", "Kalshi", "Stripe"],
                foot: "Moderate volatility • Chainlink PoR verified",
              },
              {
                badge: "Degen Tier",
                badgeClass: "bg-sol-pink text-[#111111]",
                source: "StonkFun LaunchLab",
                title: "Equity-Paired Memecoins",
                body: "Raydium bonding curves pairing meme liquidity directly against stocks, with 60% fee buyback & burn flywheels.",
                tickers: ["STONK", "TSLADOGE", "NVDAAPE", "ELONX"],
                foot: "High volatility • Automated fee buybacks",
              },
            ].map((tier) => (
              <div
                key={tier.badge}
                className="ink-border ink-shadow flex flex-col justify-between bg-paper-white p-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`ink-border-thin ${tier.badgeClass} px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide`}
                    >
                      {tier.badge}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase opacity-60">
                      {tier.source}
                    </span>
                  </div>
                  <h3 className="font-sans text-xl font-extrabold tracking-tight">
                    {tier.title}
                  </h3>
                  <p className="text-sm leading-relaxed opacity-80">
                    {tier.body}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2 font-mono text-[11px] font-bold">
                    {tier.tickers.map((t) => (
                      <span
                        key={t}
                        className="ink-border-thin bg-paper px-2 py-0.5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 border-t-2 border-dashed border-ink pt-3 font-mono text-[11px] uppercase opacity-70">
                  {tier.foot}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MANIFESTO: taped poster ============ */}
      <section className="border-t-[3px] border-ink bg-paper">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <div className="ink-border ink-shadow-lg mx-auto max-w-2xl overflow-hidden bg-paper-white">
            <div
              aria-hidden="true"
              className="h-3 w-full border-b-[3px] border-ink bg-sol-green"
            />
            <div className="space-y-6 px-8 py-14 sm:px-12 sm:py-16">
              <div className="font-poster text-6xl leading-none text-sol-green">
                “
              </div>
              <h3 className="font-poster text-3xl font-normal uppercase leading-[1.06] tracking-[-0.01em] text-ink sm:text-5xl">
                Investing should be frictionless.
                <br />
                DCA &amp; Limit Orders should feel simple.
                <br />
                <span className="ink-border-thin mt-2 inline-block bg-sol-green px-3 py-1 text-[#111111]">
                  Portfolio building should be fun.
                </span>
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="relative overflow-hidden border-t-[3px] border-ink bg-paper-deep text-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 dark:hidden"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 52% 70% at 88% 85%, rgba(20, 241, 149, 0.42) 0%, transparent 72%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden dark:block"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 52% 70% at 88% 85%, rgba(20, 241, 149, 0.22) 0%, transparent 72%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl space-y-8 px-4 py-20 text-center sm:px-6">
          <div className="space-y-4">
            <h2 className="font-poster text-4xl font-normal uppercase leading-[0.94] tracking-[-0.01em] text-ink sm:text-6xl">
              Ready to assemble your equity basket?
            </h2>
            <p className="mx-auto max-w-lg text-sm font-medium text-ink-soft sm:text-base">
              Launch Roaring Bulls on Solana Devnet. Configure your strategy in
              30 seconds and start swiping.
            </p>
          </div>

          <div>
            <button
              onClick={handleLaunchApp}
              className="ink-border ink-shadow-lg ink-press inline-flex cursor-pointer items-center gap-2.5 bg-sol-green px-10 py-4 text-base font-bold uppercase tracking-wide text-[#111111]"
            >
              <span>Start Swiping</span>
              <ArrowRight className="h-5 w-5" strokeWidth={3} />
            </button>
          </div>
        </div>
      </section>

      {/* ============ ILLUSTRATED FOOTER ============ */}
      <footer className="relative flex w-full flex-col justify-between overflow-hidden border-t-[3px] border-ink bg-[#f5f1e8] text-[#111111] dark:bg-[#121212] dark:text-[#f5f1e8] md:min-h-[760px] lg:min-h-[820px]">
        {/* Desktop (md+) full-bleed trading bull illustrations (Light & Dark) */}
        {/* eslint-disable-next-line @next/next/no-img-element -- static footer illustration */}
        <img
          src="/footer-bull-light.jpg"
          alt="Roaring Bulls mascot trading stocks at a desk"
          className="pointer-events-none absolute inset-0 hidden h-full w-full select-none object-cover object-bottom md:block md:dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- static footer illustration */}
        <img
          src="/footer-bull-2.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full select-none object-cover object-bottom md:dark:block"
        />

        {/* Desktop top & bottom scrims (Light & Dark) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block md:dark:hidden"
          style={{
            background:
              "linear-gradient(to bottom, rgba(245, 241, 232, 0.92) 0%, rgba(245, 241, 232, 0.35) 26%, transparent 46%), linear-gradient(to top, rgba(245, 241, 232, 0.94) 0%, rgba(245, 241, 232, 0.55) 11%, transparent 21%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:dark:block"
          style={{
            background:
              "linear-gradient(to bottom, rgba(18, 18, 18, 0.88) 0%, rgba(18, 18, 18, 0.42) 26%, transparent 48%), linear-gradient(to top, rgba(14, 15, 20, 0.90) 0%, rgba(14, 15, 20, 0.35) 14%, transparent 24%)",
          }}
        />

        {/* Top content grid (clean surface on mobile so links never collide with bull) */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-4 pt-10 sm:px-6 md:pb-0 md:pt-14">
          <div className="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-12">
            {/* Left: Wordmark & description */}
            <div className="space-y-3 lg:col-span-5">
              <p className="font-poster text-2xl font-normal uppercase tracking-wide text-[#111111] dark:text-[#f5f1e8]">
                ROARING BULLS
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[#111111]/75 dark:text-[#f5f1e8]/75">
                Fixed-budget, swipe-based basket curation for tokenized equities
                on Solana—from blue-chip xStocks to pre-IPO unicorns and memes.
              </p>
            </div>

            {/* Right: 3 clean navigation columns */}
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 lg:col-span-7">
              <div className="space-y-2.5">
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-[#f5f1e8]">
                  Product
                </h3>
                <ul className="space-y-2 text-sm text-[#111111]/80 dark:text-[#f5f1e8]/75">
                  <li>
                    <button
                      type="button"
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className="cursor-pointer transition-colors hover:text-[#111111] hover:underline hover:decoration-sol-green hover:decoration-2 hover:underline-offset-4 dark:hover:text-sol-green dark:hover:no-underline"
                    >
                      Overview
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleLaunchApp}
                      className="cursor-pointer transition-colors hover:text-[#111111] hover:underline hover:decoration-sol-green hover:decoration-2 hover:underline-offset-4 dark:hover:text-sol-green dark:hover:no-underline"
                    >
                      Swipe Deck
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => router.push("/search")}
                      className="cursor-pointer transition-colors hover:text-[#111111] hover:underline hover:decoration-sol-green hover:decoration-2 hover:underline-offset-4 dark:hover:text-sol-green dark:hover:no-underline"
                    >
                      Search Catalog
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setIsPortfolioOpen(true)}
                      className="cursor-pointer transition-colors hover:text-[#111111] hover:underline hover:decoration-sol-green hover:decoration-2 hover:underline-offset-4 dark:hover:text-sol-green dark:hover:no-underline"
                    >
                      Portfolio
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-[#f5f1e8]">
                  Risk Tiers
                </h3>
                <ul className="space-y-2 text-sm text-[#111111]/80 dark:text-[#f5f1e8]/75">
                  {(
                    [
                      { label: "Conservative (xStocks)", tier: "conservative" },
                      { label: "Balanced (Pre-IPO)", tier: "balanced" },
                      { label: "Degen (StonkFun)", tier: "degen" },
                    ] as { label: string; tier: RiskTier }[]
                  ).map((item) => (
                    <li key={item.tier}>
                      <button
                        type="button"
                        onClick={() => {
                          setRiskTier(item.tier);
                          setActiveTab("app");
                        }}
                        className="cursor-pointer text-left transition-colors hover:text-[#111111] hover:underline hover:decoration-sol-green hover:decoration-2 hover:underline-offset-4 dark:hover:text-sol-green dark:hover:no-underline"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-[#f5f1e8]">
                  Guide & Status
                </h3>
                <ul className="space-y-2 text-sm text-[#111111]/80 dark:text-[#f5f1e8]/75">
                  <li>
                    <a
                      href="#how-it-works"
                      className="transition-colors hover:text-[#111111] hover:underline hover:decoration-sol-green hover:decoration-2 hover:underline-offset-4 dark:hover:text-sol-green dark:hover:no-underline"
                    >
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#demo-ticket"
                      className="transition-colors hover:text-[#111111] hover:underline hover:decoration-sol-green hover:decoration-2 hover:underline-offset-4 dark:hover:text-sol-green dark:hover:no-underline"
                    >
                      Demo Ticket
                    </a>
                  </li>
                  <li className="font-mono text-xs text-[#111111]/60 dark:text-[#f5f1e8]/55">
                    Live Jupiter Prices
                  </li>
                  <li className="font-mono text-xs text-[#111111]/60 dark:text-[#f5f1e8]/55">
                    Solana Devnet Mock
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile (< md) uncropped trading bull scene placed cleanly below links */}
        <div className="relative my-2 w-full md:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- static footer illustration */}
          <img
            src="/footer-bull-light.jpg"
            alt="Roaring Bulls mascot trading stocks at a desk"
            className="aspect-[16/9] w-full select-none object-cover object-center dark:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 dark:hidden"
            style={{
              background:
                "linear-gradient(to bottom, #f5f1e8 0%, rgba(245, 241, 232, 0) 22%), linear-gradient(to top, #f5f1e8 0%, rgba(245, 241, 232, 0) 22%)",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- static footer illustration */}
          <img
            src="/footer-bull-2.jpg"
            alt=""
            aria-hidden="true"
            className="hidden aspect-[16/9] w-full select-none object-cover object-center dark:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden dark:block"
            style={{
              background:
                "linear-gradient(to bottom, #121212 0%, rgba(18, 18, 18, 0) 24%), linear-gradient(to top, #121212 0%, rgba(18, 18, 18, 0) 24%)",
            }}
          />
        </div>

        {/* Bottom hairline bar */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 sm:px-6 md:pt-4">
          <div className="flex flex-col items-center justify-between gap-2 border-t border-[#111111]/20 pt-4 text-center font-mono text-[11px] text-[#111111]/75 dark:border-[#f5f1e8]/20 dark:text-[#f5f1e8]/75 sm:flex-row sm:text-left sm:text-xs">
            <span>© 2026 Roaring Bulls. All rights reserved.</span>
            <span>
              Solana Devnet Locked • Simulated Execution • Live Prices
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
