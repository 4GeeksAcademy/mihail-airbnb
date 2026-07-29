import Image from "next/image";
import Link from "next/link";

import type { Listing } from "@/types/listing";

type ListingCardProps = {
  listing: Listing;
  onSelectListing?: (listingId: string) => void;
};

export const ListingCard = ({ listing, onSelectListing }: ListingCardProps) => {
  if (onSelectListing) {
    return (
      <button
        type="button"
        onClick={() => onSelectListing(listing.id)}
        className="group w-full rounded-2xl border border-zinc-200 bg-white p-3 text-left transition hover:-translate-y-0.5 hover:shadow-md"
      >
        <div className="relative h-40 overflow-hidden rounded-xl">
          <Image
            src={listing.imageUrl}
            alt={`${listing.title} photo`}
            fill
            className="object-cover transition duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
          <p className="absolute bottom-2 left-2 text-xs font-medium text-white">{listing.imageHint}</p>
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <p className="font-semibold text-zinc-900">{listing.title}</p>
            <p className="text-sm text-muted">{listing.location}</p>
            <p className="mt-1 text-sm">
              <span className="font-semibold">${listing.pricePerNight}</span> / night
            </p>
          </div>
          <p className="text-sm font-semibold">{listing.rating.toFixed(2)} *</p>
        </div>
      </button>
    );
  }

  return (
    <Link
      href={`/rooms/${listing.id}`}
      className="group rounded-2xl border border-zinc-200 bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative h-40 overflow-hidden rounded-xl">
        <Image
          src={listing.imageUrl}
          alt={`${listing.title} photo`}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        <p className="absolute bottom-2 left-2 text-xs font-medium text-white">{listing.imageHint}</p>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-zinc-900">{listing.title}</p>
          <p className="text-sm text-muted">{listing.location}</p>
          <p className="mt-1 text-sm">
            <span className="font-semibold">${listing.pricePerNight}</span> / night
          </p>
        </div>
        <p className="text-sm font-semibold">{listing.rating.toFixed(2)} *</p>
      </div>
    </Link>
  );
};
