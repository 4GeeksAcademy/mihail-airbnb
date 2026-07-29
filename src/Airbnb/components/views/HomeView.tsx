"use client";

import { useEffect, useState } from "react";

import { CategoryFilter } from "@/components/CategoryFilter";
import { ListingGrid } from "@/components/ListingGrid";
import { ListingQuickViewModal } from "@/components/ListingQuickViewModal";
import { TopNav } from "@/components/TopNav";
import { categories, listings, roomsById } from "@/lib/mockData";
import { filterListings } from "@/lib/listingFilters";
import type { Listing } from "@/types/listing";
import type { Room } from "@/types/room";

export const HomeView = () => {
  const [loading, setLoading] = useState(true);
  const [allListings, setAllListings] = useState<Listing[]>([]);
  const [visibleListings, setVisibleListings] = useState<Listing[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAllListings(listings);
      setVisibleListings(listings);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleSearchChange = (nextValue: string) => {
    setSearchValue(nextValue);
    setVisibleListings(filterListings(allListings, nextValue, activeCategory));
  };

  const handleCategoryChange = (nextCategory: string) => {
    setActiveCategory(nextCategory);
    setVisibleListings(filterListings(allListings, searchValue, nextCategory));
  };

  return (
    <main className="min-h-screen bg-background">
      <TopNav searchValue={searchValue} onSearchChange={handleSearchChange} />
      <CategoryFilter
        categories={["All", ...categories]}
        activeCategory={activeCategory}
        onSelectCategory={handleCategoryChange}
      />
      <section className="mx-auto w-full max-w-6xl px-4 pb-10 md:px-6">
        {loading ? (
          <p className="rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-muted">Loading stays...</p>
        ) : (
          <ListingGrid listings={visibleListings} onSelectListing={(listingId) => setSelectedRoom(roomsById[listingId] ?? null)} />
        )}
      </section>

      {selectedRoom ? (
        <ListingQuickViewModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      ) : null}
    </main>
  );
};
