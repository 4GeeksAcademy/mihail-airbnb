"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type BookingCardProps = {
  roomId: string;
  pricePerNight: number;
};

export const BookingCard = ({ roomId, pricePerNight }: BookingCardProps) => {
  const router = useRouter();
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(2);
  const cleaningFee = 68;
  const serviceFee = Math.round(pricePerNight * 0.14);
  const staySubtotal = pricePerNight * nights;
  const total = staySubtotal + cleaningFee + serviceFee;

  const increaseGuests = () => setGuests((current) => Math.min(6, current + 1));
  const decreaseGuests = () => setGuests((current) => Math.max(1, current - 1));
  const increaseNights = () => setNights((current) => Math.min(30, current + 1));
  const decreaseNights = () => setNights((current) => Math.max(1, current - 1));

  const handleReserve = () => {
    const params = new URLSearchParams({
      roomId,
      guests: String(guests),
      nights: String(nights),
    });

    router.push(`/checkout?${params.toString()}`);
  };

  return (
    <aside className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm md:sticky md:top-24">
      <p className="text-lg">
        <span className="font-semibold">${pricePerNight}</span> / night
      </p>
      <div className="mt-4 grid grid-cols-2 gap-0 overflow-hidden rounded-xl border border-zinc-300">
        <label className="border-r border-zinc-300 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-700">
          Check-in
          <input type="text" readOnly value="Aug 12" className="mt-0.5 block w-full text-sm font-normal text-zinc-900 outline-none" />
        </label>
        <label className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-700">
          Checkout
          <input type="text" readOnly value="Aug 17" className="mt-0.5 block w-full text-sm font-normal text-zinc-900 outline-none" />
        </label>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-zinc-200 p-2.5">
        <span className="text-sm">Guests</span>
        <div className="flex items-center gap-2">
          <button type="button" onClick={decreaseGuests} className="h-8 w-8 rounded-full border border-zinc-300">
            -
          </button>
          <span className="w-6 text-center">{guests}</span>
          <button type="button" onClick={increaseGuests} className="h-8 w-8 rounded-full border border-zinc-300">
            +
          </button>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-zinc-200 p-2.5">
        <span className="text-sm">Nights</span>
        <div className="flex items-center gap-2">
          <button type="button" onClick={decreaseNights} className="h-8 w-8 rounded-full border border-zinc-300">
            -
          </button>
          <span className="w-6 text-center">{nights}</span>
          <button type="button" onClick={increaseNights} className="h-8 w-8 rounded-full border border-zinc-300">
            +
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={handleReserve}
        className="mt-4 w-full rounded-xl bg-brand px-4 py-3 font-semibold text-white"
      >
        Reserve
      </button>
      <p className="mt-3 text-center text-xs text-muted">You won&apos;t be charged yet</p>

      <div className="mt-4 space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-zinc-700">${pricePerNight} x {nights} nights</span>
          <span>${staySubtotal}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-zinc-700">Cleaning fee</span>
          <span>${cleaningFee}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-zinc-700">Service fee</span>
          <span>${serviceFee}</span>
        </div>
      </div>
      <div className="mt-4 border-t border-zinc-200 pt-3 text-sm font-semibold">
        <div className="flex items-center justify-between">
          <span>Total before taxes</span>
          <span>${total}</span>
        </div>
      </div>
    </aside>
  );
};
