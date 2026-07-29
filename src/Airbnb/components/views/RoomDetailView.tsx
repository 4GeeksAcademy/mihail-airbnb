"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { AmenitiesGrid } from "@/components/AmenitiesGrid";
import { BookingCard } from "@/components/BookingCard";
import { HostInfoRow } from "@/components/HostInfoRow";
import { ListingHeader } from "@/components/ListingHeader";
import { roomsById } from "@/lib/mockData";
import type { Room } from "@/types/room";

type RoomDetailViewProps = {
  roomId: string;
};

export const RoomDetailView = ({ roomId }: RoomDetailViewProps) => {
  const [loading, setLoading] = useState(true);
  const [room, setRoom] = useState<Room | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRoom(roomsById[roomId] ?? null);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [roomId]);

  if (loading) {
    return <main className="p-4 text-sm text-muted">Loading room details...</main>;
  }

  if (!room) {
    return <main className="p-4 text-sm text-muted">Room not found.</main>;
  }

  const goToNextPhoto = () => {
    setActivePhotoIndex((current) => (current + 1) % room.photos.length);
  };

  const goToPreviousPhoto = () => {
    setActivePhotoIndex((current) => (current - 1 + room.photos.length) % room.photos.length);
  };

  const previewPhotos = [
    room.photos[activePhotoIndex],
    room.photos[(activePhotoIndex + 1) % room.photos.length],
    room.photos[(activePhotoIndex + 2) % room.photos.length],
    room.photos[(activePhotoIndex + 1) % room.photos.length],
    room.photos[(activePhotoIndex + 2) % room.photos.length],
  ];

  return (
    <main className="min-h-screen bg-background px-4 py-4 md:px-6 md:py-6">
      <div className="mx-auto w-full max-w-6xl space-y-5">
        <div className="flex items-center justify-between gap-3">
          <Link href="/catalog" className="inline-block rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium">
            Back to stays
          </Link>
          <p className="text-sm text-muted">{room.location}</p>
        </div>

        <ListingHeader room={room} />

        <section className="grid grid-cols-1 gap-2 md:grid-cols-4 md:grid-rows-2">
          <button
            type="button"
            onClick={goToPreviousPhoto}
            className="relative h-72 overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 md:h-[28rem]"
          >
            <Image src={previewPhotos[0]} alt={`${room.title} main photo`} fill className="object-cover" />
          </button>
          {previewPhotos.slice(1).map((photo, index) => (
            <button
              key={`${photo}-${index}`}
              type="button"
              onClick={goToNextPhoto}
              className="relative h-36 overflow-hidden rounded-2xl md:h-[13.8rem]"
            >
              <Image src={photo} alt={`${room.title} preview ${index + 1}`} fill className="object-cover" />
            </button>
          ))}
        </section>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.7fr_1fr]">
          <section className="space-y-6">
            <HostInfoRow room={room} />

            <section className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-xl font-semibold text-zinc-900">About this place</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-700">{room.description}</p>
              <p className="mt-3 rounded-xl bg-zinc-100 px-3 py-2 text-sm font-medium text-zinc-800">
                Highlight: {room.highlight}
              </p>
            </section>

            <AmenitiesGrid amenities={room.amenities} />
          </section>

          <BookingCard roomId={room.id} pricePerNight={room.pricePerNight} />
        </div>
      </div>
    </main>
  );
};
