"use client";

import { useMemo, useState } from "react";

import { CategoryFilter } from "@/components/CategoryFilter";
import { ListingGrid } from "@/components/ListingGrid";
import { ListingQuickViewModal } from "@/components/ListingQuickViewModal";
import { TopNav } from "@/components/TopNav";
import { categories, listings, roomsById } from "@/lib/mockData";
import { filterListings } from "@/lib/listingFilters";
import type { Room } from "@/types/room";

export const HomeView = () => {
  const [searchValue, setSearchValue] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const visibleListings = useMemo(() => {
    return filterListings(listings, searchValue, activeCategory);
  }, [searchValue, activeCategory]);

  const handleSearchChange = (nextValue: string) => {
    setSearchValue(nextValue);
  };

  const handleCategoryChange = (nextCategory: string) => {
    setActiveCategory(nextCategory);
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
        <ListingGrid listings={visibleListings} onSelectListing={(listingId) => setSelectedRoom(roomsById[listingId] ?? null)} />
      </section>

      {selectedRoom ? (
        <ListingQuickViewModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      ) : null}
    </main>
  );
};
