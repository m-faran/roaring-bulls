"use client";

import { useState, useRef, useEffect } from "react";
import { ThemeToggle } from "./theme-toggle";
import { ClusterSelect } from "./cluster-select";
import { WalletButton } from "./wallet-button";
import { useBasket } from "../lib/store/basket-context";
import { usePortfolio } from "../lib/store/portfolio-context";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";

export function AppHeader() {
  const { setIsPortfolioOpen, activeTab, setActiveTab } = useBasket();
  const { positions, dcas, limitOrders } = usePortfolio();
  const totalActive = positions.length + dcas.length + limitOrders.length;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // /search is a real route — the tab highlights from the pathname and
  // navigates with the router; the other two tabs are state-driven.
  const pathname = usePathname();
  const router = useRouter();
  const isSearchRoute = pathname === "/search";

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileMenuOpen]);

  const navItems = [
    {
      id: "overview",
      label: "Overview",
      isActive: activeTab === "landing" && !isSearchRoute,
      activeClass: "bg-ink text-paper",
      idleClass: "bg-paper text-ink hover:bg-paper-deep",
      onClick: () => {
        setActiveTab("landing");
        router.push("/");
      },
    },
    {
      id: "search",
      label: "Search",
      isActive: isSearchRoute,
      activeClass: "bg-ink text-paper",
      idleClass: "bg-paper text-ink hover:bg-paper-deep",
      onClick: () => {
        router.push("/search");
      },
    },
    {
      id: "swipe-deck",
      label: "Swipe Deck",
      isActive: activeTab === "app" && !isSearchRoute,
      activeClass: "bg-ink text-paper",
      idleClass: "bg-sol-yellow text-[#111111] hover:bg-sol-green",
      onClick: () => {
        setActiveTab("app");
        router.push("/");
      },
    },
    {
      id: "portfolio",
      label: "Portfolio",
      isActive: false,
      activeClass: "bg-sol-pink text-[#111111]",
      idleClass: "bg-sol-pink text-[#111111] hover:brightness-95",
      badge: totalActive,
      onClick: () => {
        setIsPortfolioOpen(true);
      },
    },
  ];

  const desktopCellBase =
    "flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition-colors";

  return (
    <header
      ref={headerRef}
      className="paper-texture sticky top-0 z-30 w-full border-b-[3px] border-ink"
    >
      <div className="mx-auto flex w-full max-w-[1780px] items-center justify-between gap-3 px-4 py-3 sm:px-[4vw] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:py-3.5">
        {/* Left: Bold text-only brand wordmark */}
        <div className="min-w-0 lg:justify-self-start">
          <button
            type="button"
            onClick={() => {
              setActiveTab("landing");
              setMobileMenuOpen(false);
              router.push("/");
            }}
            className="cursor-pointer text-left"
          >
            <span className="whitespace-nowrap font-display text-xs font-black uppercase tracking-tight text-ink min-[400px]:text-base sm:text-xl">
              Roaring Bulls
            </span>
          </button>
        </div>

        {/* Center (Desktop lg+): Joined 4-cell color-blocked segmented navigation */}
        <nav
          aria-label="Primary"
          className="ink-border-thin ink-shadow-sm hidden items-stretch divide-x-2 divide-ink bg-paper lg:flex lg:justify-self-center"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`${desktopCellBase} ${
                item.isActive ? item.activeClass : item.idleClass
              }`}
            >
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="ink-border-thin flex h-4 min-w-4 items-center justify-center bg-paper-white px-1 font-mono text-[10px] font-bold text-ink">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Right: Desktop full controls vs Mobile compact Wallet + More toggle */}
        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3 lg:justify-self-end">
          <div className="hidden items-center gap-2 sm:gap-3 lg:flex">
            <ClusterSelect />
            <ThemeToggle />
          </div>

          <WalletButton />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="ink-border-thin ink-shadow-sm ink-press flex size-11 min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center bg-paper-white text-ink lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={2.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet "More" Drawer */}
      {mobileMenuOpen && (
        <div className="border-t-2 border-ink bg-paper px-4 pb-5 pt-4 lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="ink-border-thin ink-shadow-sm flex flex-col divide-y-2 divide-ink bg-paper"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.onClick();
                  setMobileMenuOpen(false);
                }}
                className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-xs font-extrabold uppercase tracking-wider transition-colors ${
                  item.isActive ? item.activeClass : item.idleClass
                }`}
              >
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ink-border-thin flex h-5 min-w-5 items-center justify-center bg-paper-white px-1.5 font-mono text-[11px] font-bold text-ink">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-ink/30 pt-3.5">
            <ClusterSelect />
            <ThemeToggle showLabel />
          </div>
        </div>
      )}
    </header>
  );
}
