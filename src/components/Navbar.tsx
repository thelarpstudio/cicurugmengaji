"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Compass,
  HeartHandshake,
  Home,
  Moon,
  Search,
  Sun,
  Calendar,
} from "lucide-react";
import { useApp } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/artikel", label: "Artikel", icon: BookOpen },
  { href: "/kajian", label: "Kajian", icon: Calendar },
  { href: "/wakaf", label: "Wakaf", icon: HeartHandshake },
  { href: "/tentang", label: "Tentang", icon: Compass },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, bookmarks } = useApp();
  const [hideBottomNav, setHideBottomNav] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 140 && currentY > lastScrollY.current + 6) {
        setHideBottomNav(true);
      } else if (currentY < lastScrollY.current - 6 || currentY < 80) {
        setHideBottomNav(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Minimal Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          {/* Brand Mark */}
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-bg-surface text-accent-primary transition-transform duration-300 group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-xl leading-none tracking-tight text-text-primary">
                Cicurug Mengaji
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-text-muted">
                Media Dakwah &amp; Wakaf
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-accent-primary"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <Link
              href="/artikel"
              aria-label="Cari artikel dakwah"
              className="flex h-9 items-center gap-2 rounded-full border border-border-subtle bg-bg-surface px-3 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Cari hukum...</span>
              {bookmarks.length > 0 && (
                <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent-primary px-1 text-[10px] font-semibold text-white">
                  {bookmarks.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Aktifkan mode terang"
                  : "Aktifkan mode malam (Qiyam)"
              }
              className="tactile-press flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-bg-surface text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-accent-secondary transition-transform duration-300 hover:rotate-45" />
              ) : (
                <Moon className="h-4 w-4 transition-transform duration-300 hover:-rotate-12" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Thumb-Zone Bottom Pill (Auto-hides while reading down) */}
      <nav
        aria-label="Navigasi Utama Mobile"
        className={`fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          hideBottomNav
            ? "pointer-events-none translate-y-20 opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <div className="flex items-center justify-around rounded-full border border-border-strong bg-bg-elevated/90 px-2 py-1.5 shadow-lg shadow-black/10 backdrop-blur-lg">
          {NAV_LINKS.slice(0, 4).map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[11px] font-medium transition-all ${
                  active
                    ? "bg-accent-primary text-white shadow-sm"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
