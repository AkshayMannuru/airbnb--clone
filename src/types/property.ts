export interface PropertyImage {
  id: number;
  src: string;
  alt: string;
  room: string;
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