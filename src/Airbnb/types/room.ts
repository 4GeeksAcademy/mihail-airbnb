import type { Listing } from "@/types/listing";

export type Room = Listing & {
  reviewsCount: number;
  hostName: string;
  yearsHosting: number;
  description: string;
  homeType: string;
  guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  highlight: string;
  amenities: string[];
  photos: string[];
};
