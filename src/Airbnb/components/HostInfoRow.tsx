import type { Room } from "@/types/room";

type HostInfoRowProps = {
  room: Room;
};

export const HostInfoRow = ({ room }: HostInfoRowProps) => {
  return (
    <section className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft font-semibold text-zinc-700">
        {room.hostName.charAt(0)}
      </div>
      <div>
        <p className="font-semibold">Hosted by {room.hostName}</p>
        <p className="text-sm text-muted">{room.yearsHosting} years hosting</p>
      </div>
    </section>
  );
};
