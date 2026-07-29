import Link from "next/link";

import { CheckoutView } from "@/components/views/CheckoutView";
import { roomsById } from "@/lib/mockData";

type CheckoutPageProps = {
  searchParams: Promise<{
    roomId?: string;
    guests?: string;
    nights?: string;
  }>;
};

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const params = await searchParams;
  const roomId = params.roomId ?? "";
  const room = roomsById[roomId];

  if (!room) {
    return (
      <main className="min-h-screen bg-background px-4 py-8 md:px-6">
        <div className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6">
          <h1 className="text-2xl font-semibold text-zinc-900">Checkout</h1>
          <p className="mt-3 text-sm text-zinc-700">We could not find that listing.</p>
          <Link href="/catalog" className="mt-4 inline-block rounded-xl border border-zinc-300 px-4 py-2 text-sm">
            Back to catalog
          </Link>
        </div>
      </main>
    );
  }

  const guests = Math.max(1, Number(params.guests ?? "1") || 1);
  const nights = Math.max(1, Number(params.nights ?? "1") || 1);

  return <CheckoutView room={room} initialGuests={guests} initialNights={nights} />;
}
