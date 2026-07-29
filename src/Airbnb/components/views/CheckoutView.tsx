"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { Room } from "@/types/room";

type CheckoutViewProps = {
  room: Room;
  initialGuests: number;
  initialNights: number;
};

type CardErrors = {
  cardNumber?: string;
  expiry?: string;
  cvc?: string;
  cardholder?: string;
};

const toDateInputValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const addDays = (dateString: string, amount: number) => {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + amount);
  return toDateInputValue(date);
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const isFutureMonth = (expiry: string) => {
  const match = expiry.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;

  const month = Number(match[1]);
  const yearTwoDigits = Number(match[2]);

  if (month < 1 || month > 12) return false;

  const now = new Date();
  const currentYearTwoDigits = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;

  if (yearTwoDigits < currentYearTwoDigits) return false;
  if (yearTwoDigits === currentYearTwoDigits && month < currentMonth) return false;

  return true;
};

export const CheckoutView = ({ room, initialGuests, initialNights }: CheckoutViewProps) => {
  const safeGuests = clamp(initialGuests, 1, 16);
  const safeNights = clamp(initialNights, 1, 30);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [guests, setGuests] = useState(safeGuests);
  const [nights, setNights] = useState(safeNights);
  const [checkIn, setCheckIn] = useState(toDateInputValue(tomorrow));
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | "applepay">("card");

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardholder, setCardholder] = useState("");
  const [errors, setErrors] = useState<CardErrors>({});
  const [confirmationMessage, setConfirmationMessage] = useState("");

  const checkOut = useMemo(() => addDays(checkIn, nights), [checkIn, nights]);

  const cleaningFee = 68;
  const staySubtotal = room.pricePerNight * nights;
  const serviceFee = Math.round(staySubtotal * 0.14);
  const total = staySubtotal + cleaningFee + serviceFee;

  const validateCard = () => {
    const nextErrors: CardErrors = {};
    const normalizedCard = cardNumber.replace(/\s+/g, "");

    if (!/^\d{13,19}$/.test(normalizedCard)) {
      nextErrors.cardNumber = "Enter a valid card number";
    }

    if (!isFutureMonth(expiry)) {
      nextErrors.expiry = "Use MM/YY and a valid future date";
    }

    if (!/^\d{3,4}$/.test(cvc)) {
      nextErrors.cvc = "CVC must be 3 or 4 digits";
    }

    if (cardholder.trim().length < 3) {
      nextErrors.cardholder = "Enter the name on card";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePay = () => {
    setConfirmationMessage("");

    if (paymentMethod === "card" && !validateCard()) {
      return;
    }

    setErrors({});
    setConfirmationMessage(
      `Reservation confirmed for ${nights} night${nights > 1 ? "s" : ""} at ${room.title}. Total paid: $${total}.`
    );
  };

  return (
    <main className="min-h-screen bg-background px-4 py-8 md:px-6">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6">
          <h1 className="text-3xl font-semibold text-zinc-900">Confirm and pay</h1>

          <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 p-3">
            <div className="relative h-20 w-28 overflow-hidden rounded-xl">
              <Image src={room.photos[0]} alt={`${room.title} cover`} fill className="object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900">{room.title}</p>
              <p className="text-sm text-zinc-600">{room.homeType} in {room.location}</p>
              <p className="text-sm text-zinc-700">${room.pricePerNight} / night</p>
            </div>
          </div>

          <section className="space-y-3 rounded-2xl border border-zinc-200 p-4">
            <h2 className="text-lg font-semibold text-zinc-900">Your trip</h2>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <label className="text-sm">
                <span className="mb-1 block text-zinc-700">Check-in</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(event) => setCheckIn(event.target.value)}
                  className="h-11 w-full rounded-xl border border-zinc-300 px-3"
                />
              </label>
              <label className="text-sm">
                <span className="mb-1 block text-zinc-700">Checkout</span>
                <input
                  type="date"
                  value={checkOut}
                  readOnly
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3"
                />
              </label>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-zinc-200 p-3">
              <span className="text-sm text-zinc-700">Guests</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuests((current) => clamp(current - 1, 1, 16))}
                  className="h-8 w-8 rounded-full border border-zinc-300"
                >
                  -
                </button>
                <span className="w-8 text-center text-sm">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests((current) => clamp(current + 1, 1, 16))}
                  className="h-8 w-8 rounded-full border border-zinc-300"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-zinc-200 p-3">
              <span className="text-sm text-zinc-700">Nights</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setNights((current) => clamp(current - 1, 1, 30))}
                  className="h-8 w-8 rounded-full border border-zinc-300"
                >
                  -
                </button>
                <span className="w-8 text-center text-sm">{nights}</span>
                <button
                  type="button"
                  onClick={() => setNights((current) => clamp(current + 1, 1, 30))}
                  className="h-8 w-8 rounded-full border border-zinc-300"
                >
                  +
                </button>
              </div>
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border border-zinc-200 p-4">
            <h2 className="text-lg font-semibold text-zinc-900">Payment option</h2>

            <label className="flex items-center gap-2 rounded-xl border border-zinc-200 px-3 py-2 text-sm">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "card"}
                onChange={() => setPaymentMethod("card")}
              />
              Credit or debit card
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-zinc-200 px-3 py-2 text-sm">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "paypal"}
                onChange={() => setPaymentMethod("paypal")}
              />
              PayPal
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-zinc-200 px-3 py-2 text-sm">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "applepay"}
                onChange={() => setPaymentMethod("applepay")}
              />
              Apple Pay
            </label>

            {paymentMethod === "card" ? (
              <div className="grid grid-cols-1 gap-2">
                <div>
                  <input
                    value={cardNumber}
                    onChange={(event) => setCardNumber(event.target.value)}
                    placeholder="Card number"
                    className="h-11 w-full rounded-xl border border-zinc-300 px-3 text-sm"
                  />
                  {errors.cardNumber ? <p className="mt-1 text-xs text-red-600">{errors.cardNumber}</p> : null}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <input
                      value={expiry}
                      onChange={(event) => setExpiry(event.target.value)}
                      placeholder="MM/YY"
                      className="h-11 w-full rounded-xl border border-zinc-300 px-3 text-sm"
                    />
                    {errors.expiry ? <p className="mt-1 text-xs text-red-600">{errors.expiry}</p> : null}
                  </div>
                  <div>
                    <input
                      value={cvc}
                      onChange={(event) => setCvc(event.target.value)}
                      placeholder="CVC"
                      className="h-11 w-full rounded-xl border border-zinc-300 px-3 text-sm"
                    />
                    {errors.cvc ? <p className="mt-1 text-xs text-red-600">{errors.cvc}</p> : null}
                  </div>
                </div>
                <div>
                  <input
                    value={cardholder}
                    onChange={(event) => setCardholder(event.target.value)}
                    placeholder="Name on card"
                    className="h-11 w-full rounded-xl border border-zinc-300 px-3 text-sm"
                  />
                  {errors.cardholder ? <p className="mt-1 text-xs text-red-600">{errors.cardholder}</p> : null}
                </div>
              </div>
            ) : (
              <p className="text-sm text-zinc-600">You will finish this payment in the selected provider window.</p>
            )}
          </section>

          <button type="button" onClick={handlePay} className="w-full rounded-xl bg-brand px-5 py-3 font-semibold text-white">
            Pay ${total}
          </button>

          {confirmationMessage ? (
            <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{confirmationMessage}</p>
          ) : null}
        </section>

        <aside className="h-fit rounded-2xl border border-zinc-200 bg-white p-6 md:sticky md:top-20">
          <h2 className="text-xl font-semibold text-zinc-900">Price details</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span>${room.pricePerNight} x {nights} nights</span>
              <span>${staySubtotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Cleaning fee</span>
              <span>${cleaningFee}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Service fee</span>
              <span>${serviceFee}</span>
            </div>
          </div>
          <div className="mt-4 border-t border-zinc-200 pt-3 text-sm font-semibold">
            <div className="flex items-center justify-between">
              <span>Total before taxes</span>
              <span>${total}</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-zinc-600">{guests} guest{guests > 1 ? "s" : ""} · {nights} night{nights > 1 ? "s" : ""}</p>
          <Link href={`/rooms/${room.id}`} className="mt-5 inline-block text-sm text-zinc-700 underline">
            Back to listing
          </Link>
        </aside>
      </div>
    </main>
  );
};
