export interface PropertyImage {
  id: number;
  globalIndex: number;
  index: number;
  src: string;
  alt: string;
  room: string;
  category: string;
  width: number;
  height: number;
}

export interface Property {
  title: string;
  location: string;
  rating: number;
  reviews: number;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  hostName: string;
  images: PropertyImage[];
}