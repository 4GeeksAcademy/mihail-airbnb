"use client";

import { useMemo, useState } from "react";

import { CategoryFilter } from "@/components/CategoryFilter";
import { ListingGrid } from "@/components/ListingGrid";
import { ListingQuickViewModal } from "@/components/ListingQuickViewModal";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { ResultsHeader } from "@/components/ResultsHeader";
import { TopNav } from "@/components/TopNav";
import { filterListings } from "@/lib/listingFilters";
import { categories, listings, roomsById } from "@/lib/mockData";
import type { Room } from "@/types/room";

export const CatalogView = () => {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [searchValue, setSearchValue] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const filteredListings = useMemo(() => {
    return filterListings(listings, searchValue, activeCategory);
  }, [searchValue, activeCategory]);

  const sortedListings = useMemo(() => {
    return [...filteredListings].sort((a, b) => {
      return sortOrder === "asc"
        ? a.pricePerNight - b.pricePerNight
        : b.pricePerNight - a.pricePerNight;
    });
  }, [filteredListings, sortOrder]);

  return (
    <main className="min-h-screen bg-background">
      <TopNav searchValue={searchValue} onSearchChange={setSearchValue} />
      <CategoryFilter
        categories={["All", ...categories]}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:px-6">
        <div className="md:w-3/5">
          <ResultsHeader
            count={sortedListings.length}
            sortOrder={sortOrder}
            onChangeSort={setSortOrder}
          />
          <ListingGrid
            listings={sortedListings}
            onSelectListing={(listingId) => setSelectedRoom(roomsById[listingId] ?? null)}
          />
        </div>
        <div className="md:w-2/5">
          <MapPlaceholder
            listings={sortedListings}
            onSelectListing={(listingId) => setSelectedRoom(roomsById[listingId] ?? null)}
          />
        </div>
      </section>

      {selectedRoom ? (
        <ListingQuickViewModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      ) : null}
    </main>
  );
};
