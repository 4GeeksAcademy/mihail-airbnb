"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type TopNavProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
};

export const TopNav = ({ searchValue, onSearchChange }: TopNavProps) => {
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    if (typeof window === "undefined") return false;

    const savedTheme = window.localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.body.classList.toggle("dark-theme", isDarkTheme);
    window.localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
  }, [isDarkTheme]);

  const toggleTheme = () => {
    setIsDarkTheme((current) => {
      const nextValue = !current;
      document.body.classList.toggle("dark-theme", nextValue);
      window.localStorage.setItem("theme", nextValue ? "dark" : "light");
      return nextValue;
    });
  };

  return (
    <header className="topbar sticky top-0 z-20 border-b border-zinc-200/70 bg-surface/95 px-4 py-3 backdrop-blur md:px-6">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3">
        <Link href="/" className="rounded-full bg-brand px-3 py-1.5 text-sm font-bold text-white">
          airbnb
        </Link>
        <input
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Start your search"
          className="topbar-input h-11 flex-1 rounded-full border border-zinc-300 bg-white px-4 text-sm outline-none ring-brand transition focus:ring-2"
        />
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDarkTheme ? "Switch to light mode" : "Switch to dark mode"}
          className="topbar-control h-11 rounded-full border border-zinc-300 bg-white px-3 text-sm font-semibold"
        >
          {isDarkTheme ? "Light" : "Dark"}
        </button>
        <button
          type="button"
          className="topbar-control h-11 w-11 rounded-full border border-zinc-300 text-sm font-semibold"
          aria-label="Open user menu"
        >
          Me
        </button>
      </div>
    </header>
  );
};
