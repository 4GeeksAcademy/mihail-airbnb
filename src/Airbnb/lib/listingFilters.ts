import type { Listing } from "@/types/listing";

export const filterListings = (
  allListings: Listing[],
  searchValue: string,
  activeCategory: string,
): Listing[] => {
  const normalizedSearch = searchValue.trim().toLowerCase();

  return allListings.filter((listing) => {
    const matchesCategory =
      activeCategory === "All" || listing.category === activeCategory;
    const matchesSearch =
      normalizedSearch.length === 0 ||
      `${listing.title} ${listing.location}`
        .toLowerCase()
        .includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });
};
