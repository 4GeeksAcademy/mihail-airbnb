"use client";

import Link from "next/link";

type TopNavProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
};

export const TopNav = ({ searchValue, onSearchChange }: TopNavProps) => {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-surface/95 px-4 py-3 backdrop-blur md:px-6">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3">
        <Link href="/" className="rounded-full bg-brand px-3 py-1.5 text-sm font-bold text-white">
          airbnb
        </Link>
        <input
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Start your search"
          className="h-11 flex-1 rounded-full border border-zinc-300 bg-white px-4 text-sm outline-none ring-brand transition focus:ring-2"
        />
        <button
          type="button"
          className="h-11 w-11 rounded-full border border-zinc-300 text-sm font-semibold"
          aria-label="Open user menu"
        >
          Me
        </button>
      </div>
    </header>
  );
};
