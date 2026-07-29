import type { Listing } from "@/types/listing";
import type { Room } from "@/types/room";

export const categories = [
  "Beach",
  "Mansions",
  "Trending",
  "Cabins",
  "Lake",
  "Countryside",
];

export const listings: Listing[] = [
  {
    id: "101",
    title: "Seaside Loft",
    location: "Miami Beach, FL",
    category: "Beach",
    pricePerNight: 189,
    rating: 4.92,
    imageHint: "Ocean-front loft",
    imageUrl: "/images/listings/seaside-loft.jpg",
    coordinates: { lat: 25.7907, lng: -80.13 },
  },
  {
    id: "102",
    title: "Palm Mansion",
    location: "Fort Lauderdale, FL",
    category: "Mansions",
    pricePerNight: 420,
    rating: 4.88,
    imageHint: "Luxury villa",
    imageUrl: "/images/listings/palm-mansion.jpg",
    coordinates: { lat: 26.1224, lng: -80.1373 },
  },
  {
    id: "103",
    title: "Urban Hideaway",
    location: "Wynwood, Miami",
    category: "Trending",
    pricePerNight: 155,
    rating: 4.7,
    imageHint: "Modern studio",
    imageUrl: "/images/listings/urban-hideaway.jpg",
    coordinates: { lat: 25.8004, lng: -80.1996 },
  },
  {
    id: "104",
    title: "Cedar Cabin",
    location: "Blue Ridge, GA",
    category: "Cabins",
    pricePerNight: 132,
    rating: 4.81,
    imageHint: "Forest cabin",
    imageUrl: "/images/listings/cedar-cabin.jpg",
    coordinates: { lat: 34.8639, lng: -84.3241 },
  },
  {
    id: "105",
    title: "Lakeside Nest",
    location: "Lake Tahoe, CA",
    category: "Lake",
    pricePerNight: 208,
    rating: 4.95,
    imageHint: "Lake house",
    imageUrl: "/images/listings/lakeside-nest.jpg",
    coordinates: { lat: 39.0968, lng: -120.0324 },
  },
  {
    id: "106",
    title: "Olive Garden Home",
    location: "Napa Valley, CA",
    category: "Countryside",
    pricePerNight: 176,
    rating: 4.76,
    imageHint: "Countryside retreat",
    imageUrl: "/images/listings/olive-garden-home.jpg",
    coordinates: { lat: 38.5025, lng: -122.2654 },
  },
];

const roomPhotosByListingId: Record<string, string[]> = {
  "101": [
    "/images/rooms/room-1.jpg",
    "/images/rooms/room-2.jpg",
    "/images/rooms/room-3.jpg",
  ],
  "102": [
    "/images/rooms/room-2.jpg",
    "/images/rooms/room-1.jpg",
    "/images/rooms/room-3.jpg",
  ],
  "103": [
    "/images/rooms/room-3.jpg",
    "/images/rooms/room-1.jpg",
    "/images/rooms/room-2.jpg",
  ],
  "104": [
    "/images/rooms/room-1.jpg",
    "/images/rooms/room-3.jpg",
    "/images/rooms/room-2.jpg",
  ],
  "105": [
    "/images/rooms/room-2.jpg",
    "/images/rooms/room-3.jpg",
    "/images/rooms/room-1.jpg",
  ],
  "106": [
    "/images/rooms/room-3.jpg",
    "/images/rooms/room-2.jpg",
    "/images/rooms/room-1.jpg",
  ],
};

const roomDetailsByListingId: Record<
  string,
  Pick<
    Room,
    "description" | "homeType" | "guests" | "bedrooms" | "beds" | "baths" | "highlight" | "amenities"
  >
> = {
  "101": {
    description:
      "Wake up to Atlantic light and spend sunset on a private balcony with direct ocean breeze. This renovated loft has an open kitchen, king bed nook, and a calm lounge designed for slow mornings after beach walks.",
    homeType: "Entire loft",
    guests: 4,
    bedrooms: 1,
    beds: 2,
    baths: 1,
    highlight: "Two blocks from the beach with partial ocean views",
    amenities: [
      "Wifi",
      "Kitchen",
      "Beach access",
      "Pool",
      "Air conditioning",
      "Self check-in",
    ],
  },
  "102": {
    description:
      "A grand Florida estate with palm-lined outdoor spaces, oversized chef kitchen, and indoor-outdoor dining. Ideal for longer stays with family gatherings, pool days, and evenings around the fire lounge.",
    homeType: "Entire villa",
    guests: 10,
    bedrooms: 5,
    beds: 6,
    baths: 4,
    highlight: "Resort-style pool and outdoor kitchen",
    amenities: [
      "Wifi",
      "Kitchen",
      "Free parking",
      "Private pool",
      "Washer",
      "BBQ grill",
    ],
  },
  "103": {
    description:
      "Modern studio in the heart of Wynwood with curated art, floor-to-ceiling windows, and a compact but premium kitchen. Walk to galleries, cafes, and nightlife while keeping a quiet retreat above the city.",
    homeType: "Entire rental unit",
    guests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    highlight: "Walkable to Wynwood walls, cafes, and galleries",
    amenities: [
      "Wifi",
      "Workspace",
      "Kitchen",
      "Washer",
      "Air conditioning",
      "Elevator",
    ],
  },
  "104": {
    description:
      "Wood-clad mountain cabin with a stone fireplace, wraparound deck, and pine forest surroundings. Perfect for unplugged weekends, stargazing, and nearby hiking trails year-round.",
    homeType: "Entire cabin",
    guests: 6,
    bedrooms: 2,
    beds: 3,
    baths: 2,
    highlight: "Private deck facing old-growth forest",
    amenities: [
      "Wifi",
      "Kitchen",
      "Indoor fireplace",
      "Hot tub",
      "Free parking",
      "Pet friendly",
    ],
  },
  "105": {
    description:
      "Bright waterfront home with dock access and broad lake views from the living room. Enjoy paddle mornings, alpine afternoons, and cozy nights by the fire with full-home comfort.",
    homeType: "Entire home",
    guests: 7,
    bedrooms: 3,
    beds: 4,
    baths: 2,
    highlight: "Dock access and panoramic lake sunsets",
    amenities: [
      "Wifi",
      "Kitchen",
      "Lake access",
      "Fireplace",
      "Free parking",
      "Kayaks",
    ],
  },
  "106": {
    description:
      "Countryside retreat surrounded by vineyards and olive groves, with a shaded courtyard for long lunches. The interiors mix rustic textures with modern comforts for a warm, relaxed stay.",
    homeType: "Entire cottage",
    guests: 5,
    bedrooms: 2,
    beds: 3,
    baths: 2,
    highlight: "Quiet vineyard setting with courtyard dining",
    amenities: [
      "Wifi",
      "Kitchen",
      "Free parking",
      "Washer",
      "Air conditioning",
      "Patio",
    ],
  },
};

export const roomsById: Record<string, Room> = Object.fromEntries(
  listings.map((listing, index) => [
    listing.id,
    {
      ...listing,
      reviewsCount: 30 + index * 12,
      hostName: ["Sofia", "Liam", "Noah", "Mia", "Olivia", "Ethan"][index],
      yearsHosting: 2 + index,
      ...roomDetailsByListingId[listing.id],
      photos: roomPhotosByListingId[listing.id] ?? [listing.imageUrl],
    },
  ]),
);
