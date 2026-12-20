"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  bookmarks: string[];
  toggleBookmark: (slug: string) => void;
  isBookmarked: (slug: string) => boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("cm-theme") as Theme | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = savedTheme ?? (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");

    try {
      const savedBookmarks = localStorage.getItem("cm-bookmarks");
      if (savedBookmarks) {
        setBookmarks(JSON.parse(savedBookmarks));
      }
    } catch {
      // ignore malformed localStorage
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("cm-theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  };

  const toggleBookmark = (slug: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug];
      localStorage.setItem("cm-bookmarks", JSON.stringify(next));
      return next;
    });
  };

  const isBookmarked = (slug: string) => bookmarks.includes(slug);

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, bookmarks, toggleBookmark, isBookmarked }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useApp must be used within ThemeProvider");
  }
  return ctx;
}
