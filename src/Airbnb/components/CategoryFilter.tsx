"use client";

type CategoryFilterProps = {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
};

export const CategoryFilter = ({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) => {
  return (
    <div className="mx-auto flex w-full max-w-6xl gap-3 overflow-x-auto px-4 py-3 md:px-6">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
              isActive
                ? "border-brand bg-brand text-white"
                : "border-zinc-300 bg-white text-zinc-700"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};
