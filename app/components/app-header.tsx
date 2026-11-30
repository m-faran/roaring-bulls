"use client";

import { ThemeToggle } from "./theme-toggle";
import { ClusterSelect } from "./cluster-select";
import { WalletButton } from "./wallet-button";
import { useBasket } from "../lib/store/basket-context";
import { usePortfolio } from "../lib/store/portfolio-context";
import { usePathname, useRouter } from "next/navigation";

export function AppHeader() {
  const { setIsPortfolioOpen, activeTab, setActiveTab } = useBasket();
  const { positions, dcas, limitOrders } = usePortfolio();
  const totalActive = positions.length + dcas.length + limitOrders.length;

  // /search is a real route — the tab highlights from the pathname and
  // navigates with the router; the other two tabs are state-driven.
  const pathname = usePathname();
  const router = useRouter();
  const isSearchRoute = pathname === "/search";

  const cellBase =
    "flex flex-1 sm:flex-initial items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap px-2.5 py-2 sm:px-5 sm:py-2.5 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider transition-colors";

  return (
    <header className="paper-texture sticky top-0 z-30 w-full border-b-[3px] border-ink">
      <div className="mx-auto flex w-full max-w-[1780px] flex-wrap items-center justify-between gap-y-3 px-[4vw] py-3.5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        {/* Left: Bold text-only brand wordmark */}
        <div className="lg:justify-self-start">
          <button
            type="button"
            onClick={() => {
              setActiveTab("landing");
              router.push("/");
            }}
            className="cursor-pointer text-left"
          >
            <span className="font-display text-lg font-black uppercase tracking-tight text-ink sm:text-xl">
              Roaring Bulls
            </span>
          </button>
        </div>

        {/* Center: Joined 4-cell color-blocked segmented navigation */}
        <nav
          aria-label="Primary"
          className="ink-border-thin ink-shadow-sm order-3 flex w-full items-stretch divide-x-2 divide-ink bg-paper sm:w-auto lg:order-none lg:justify-self-center"
        >
          <button
            type="button"
            onClick={() => {
              setActiveTab("landing");
              router.push("/");
            }}
            className={`${cellBase} ${
              activeTab === "landing" && !isSearchRoute
                ? "bg-ink text-paper"
                : "bg-paper text-ink hover:bg-paper-deep"
            }`}
          >
            Overview
          </button>

          <button
            type="button"
            onClick={() => router.push("/search")}
            className={`${cellBase} ${
              isSearchRoute
                ? "bg-ink text-paper"
                : "bg-paper text-ink hover:bg-paper-deep"
            }`}
          >
            Search
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("app");
              router.push("/");
            }}
            className={`${cellBase} ${
              activeTab === "app" && !isSearchRoute
                ? "bg-ink text-paper"
                : "bg-sol-yellow text-[#111111] hover:bg-sol-green"
            }`}
          >
            Swipe Deck
          </button>

          <button
            type="button"
            onClick={() => setIsPortfolioOpen(true)}
            className={`${cellBase} bg-sol-pink text-[#111111] hover:brightness-95`}
          >
            <span>Portfolio</span>
            {totalActive > 0 && (
              <span className="ink-border-thin flex h-4 min-w-4 items-center justify-center bg-paper-white px-1 font-mono text-[10px] font-bold text-ink">
                {totalActive}
              </span>
            )}
          </button>
        </nav>

        {/* Right: Lightweight status + theme + framed Connect Wallet */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 lg:justify-self-end">
          <ClusterSelect />
          <ThemeToggle />
          <WalletButton />
        </div>
      </div>
    </header>
  );
}
