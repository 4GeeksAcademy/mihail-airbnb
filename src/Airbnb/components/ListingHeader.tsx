import type { Room } from "@/types/room";

type ListingHeaderProps = {
  room: Room;
};

export const ListingHeader = ({ room }: ListingHeaderProps) => {
  return (
    <section className="space-y-2">
      <h1 className="text-3xl text-zinc-900 md:text-4xl">{room.title}</h1>
      <p className="text-sm text-muted">
        {room.homeType} in {room.location}
      </p>
      <p className="text-sm text-zinc-700">
        {room.guests} guests · {room.bedrooms} bedrooms · {room.beds} beds · {room.baths} baths
      </p>
      <p className="text-sm font-medium text-zinc-900">
        {room.rating.toFixed(2)} · {room.reviewsCount} reviews · Guest favorite
      </p>
    </section>
  );
};
