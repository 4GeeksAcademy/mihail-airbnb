export type Listing = {
  id: string;
  title: string;
  location: string;
  category: string;
  pricePerNight: number;
  rating: number;
  imageHint: string;
  imageUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
};
