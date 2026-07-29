"use client";

import { useMemo, useState } from "react";

import { ListingGrid } from "@/components/ListingGrid";
import { ListingQuickViewModal } from "@/components/ListingQuickViewModal";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { ResultsHeader } from "@/components/ResultsHeader";
import { TopNav } from "@/components/TopNav";
import { listings, roomsById } from "@/lib/mockData";
import type { Room } from "@/types/room";

export const CatalogView = () => {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const sortedListings = useMemo(() => {
    return [...listings].sort((a, b) => {
      return sortOrder === "asc"
        ? a.pricePerNight - b.pricePerNight
        : b.pricePerNight - a.pricePerNight;
    });
  }, [sortOrder]);

  return (
    <main className="min-h-screen bg-background">
      <TopNav searchValue="" onSearchChange={() => undefined} />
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
          <MapPlaceholder />
        </div>
      </section>

      {selectedRoom ? (
        <ListingQuickViewModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      ) : null}
    </main>
  );
};
