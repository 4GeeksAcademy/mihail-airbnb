import type { Listing } from "@/types/listing";
import { ListingCard } from "@/components/ListingCard";

type ListingGridProps = {
  listings: Listing[];
  onSelectListing?: (listingId: string) => void;
};

export const ListingGrid = ({ listings, onSelectListing }: ListingGridProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} onSelectListing={onSelectListing} />
      ))}
    </div>
  );
};
