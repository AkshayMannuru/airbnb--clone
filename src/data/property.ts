import { Property } from "@/types/property";

export const property: Property = {
  title: "Romantic Jacuzzi 1BHK Condominium",
  location: "Candolim, Goa, India",
  rating: 4.95,
  reviews: 19,
  guests: 3,
  bedrooms: 1,
  beds: 1,
  bathrooms: 1,
  hostName: "Mirashya Homes",

  images: [
    {
      id: 1,
      src: "/images/image-1.jpg",
      alt: "Property living room",
      room: "Living room",
    },
    {
      id: 2,
      src: "/images/image-2.jpg",
      alt: "Property bedroom",
      room: "Bedroom",
    },
    {
      id: 3,
      src: "/images/image-3.jpg",
      alt: "Property kitchen",
      room: "Kitchen",
    },
    {
      id: 4,
      src: "/images/image-4.jpg",
      alt: "Property bathroom",
      room: "Bathroom",
    },
    {
      id: 5,
      src: "/images/image-5.jpg",
      alt: "Property exterior",
      room: "Exterior",
    },
  ],
};