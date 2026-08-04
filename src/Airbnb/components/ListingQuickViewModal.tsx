"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { Room } from "@/types/room";

type ListingQuickViewModalProps = {
  room: Room;
  onClose: () => void;
};

export const ListingQuickViewModal = ({ room, onClose }: ListingQuickViewModalProps) => {
  const router = useRouter();
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(2);

  const handleReserve = () => {
    const params = new URLSearchParams({
      roomId: room.id,
      guests: String(guests),
      nights: String(nights),
    });

    router.push(`/checkout?${params.toString()}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 px-0 md:items-center md:px-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-2xl overflow-hidden rounded-t-3xl bg-white shadow-2xl md:rounded-3xl">
        <div className="relative h-60 w-full md:h-80">
          <Image src={room.photos[0]} alt={`${room.title} quick preview`} fill className="object-cover" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-zinc-900"
          >
            Close
          </button>
        </div>

        <div className="space-y-3 p-5">
          <h2 className="text-2xl font-semibold text-zinc-900">{room.title}</h2>
          <p className="text-sm text-muted">{room.homeType} in {room.location}</p>
          <p className="text-sm leading-6 text-zinc-700">{room.description}</p>

          <section className="rounded-xl border border-zinc-200 p-3">
            <h3 className="text-sm font-semibold text-zinc-900">Things offered by the host</h3>
            <ul className="mt-2 grid gap-1 pl-5 text-sm text-zinc-700 marker:text-zinc-400">
              {room.amenities.slice(0, 6).map((amenity) => (
                <li key={amenity}>{amenity}</li>
              ))}
            </ul>
          </section>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 px-3 py-2">
              <span className="text-sm">Guests</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuests((current) => Math.max(1, current - 1))}
                  className="h-7 w-7 rounded-full border border-zinc-300"
                >
                  -
                </button>
                <span className="w-5 text-center text-sm">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests((current) => Math.min(6, current + 1))}
                  className="h-7 w-7 rounded-full border border-zinc-300"
                >
                  +
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 px-3 py-2">
              <span className="text-sm">Nights</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setNights((current) => Math.max(1, current - 1))}
                  className="h-7 w-7 rounded-full border border-zinc-300"
                >
                  -
                </button>
                <span className="w-5 text-center text-sm">{nights}</span>
                <button
                  type="button"
                  onClick={() => setNights((current) => Math.min(30, current + 1))}
                  className="h-7 w-7 rounded-full border border-zinc-300"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-200 pt-4">
            <p className="text-base">
              <span className="font-semibold">${room.pricePerNight}</span> / night
            </p>
            <button
              type="button"
              onClick={handleReserve}
              className="rounded-xl bg-brand px-5 py-2.5 font-semibold text-white"
            >
              Reserve
            </button>
          </div>
        </div>
      </div>
      <button type="button" aria-label="Close quick view" onClick={onClose} className="absolute inset-0 -z-10" />
    </div>
  );
};