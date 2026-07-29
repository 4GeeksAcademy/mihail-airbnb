type AmenitiesGridProps = {
  amenities: string[];
};

export const AmenitiesGrid = ({ amenities }: AmenitiesGridProps) => {
  return (
    <section>
      <h2 className="mb-3 text-xl text-zinc-900">Amenities</h2>
      <div className="grid grid-cols-2 gap-2">
        {amenities.map((amenity) => (
          <div key={amenity} className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm">
            {amenity}
          </div>
        ))}
      </div>
    </section>
  );
};
