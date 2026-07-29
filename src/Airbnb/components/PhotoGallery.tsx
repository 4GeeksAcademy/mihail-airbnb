"use client";

import Image from "next/image";

type PhotoGalleryProps = {
  photos: string[];
  activeIndex: number;
  onNext: () => void;
  onPrevious: () => void;
};

export const PhotoGallery = ({
  photos,
  activeIndex,
  onNext,
  onPrevious,
}: PhotoGalleryProps) => {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-3">
      <div className="relative h-64 overflow-hidden rounded-xl md:h-80">
        <Image
          src={photos[activeIndex]}
          alt={`Room photo ${activeIndex + 1}`}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <p>
          {activeIndex + 1} / {photos.length}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={onPrevious} className="rounded-lg border border-zinc-300 px-3 py-1.5">
            Previous
          </button>
          <button type="button" onClick={onNext} className="rounded-lg border border-zinc-300 px-3 py-1.5">
            Next
          </button>
        </div>
      </div>
    </section>
  );
};
