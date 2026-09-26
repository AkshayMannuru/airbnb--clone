import { Property } from "@/types/property";

const imagePath = (filename: string) => `/assets/images/${filename}`;

export const listingMedia = {
  hostAvatar: imagePath("avatars/host.jpeg"),
  coHostAvatars: [
    imagePath("avatars/co1.jpg"),
    imagePath("avatars/co2.jpg"),
    imagePath("avatars/co3.jpg"),
  ],
  reviewAvatars: [
    imagePath("avatars/rev1.jpeg"),
    imagePath("avatars/rev2.jpeg"),
    imagePath("avatars/rev3.jpeg"),
    imagePath("avatars/rev4.jpeg"),
    imagePath("avatars/rev5.jpeg"),
  ],
  reviewTopics: [
    { image: imagePath("chips/comfort.png"), label: "Comfort", count: "6" },
    { image: imagePath("chips/accuracy.png"), label: "Accuracy", count: "5" },
    { image: imagePath("chips/hot-tub.png"), label: "Hot tub", count: "5" },
    { image: imagePath("chips/condition.png"), label: "Condition", count: "4" },
    { image: imagePath("chips/hospitality.png"), label: "Hospitality", count: "8" },
    { image: imagePath("chips/cleanliness.png"), label: "Cleanliness", count: "4" },
    { image: imagePath("chips/amenities.png"), label: "Amenities", count: "2" },
    { image: imagePath("chips/indoor-spaces.png"), label: "Interior", count: "2" },
  ],
  ratingCategoryImages: {
    Cleanliness: imagePath("chips/cleanliness.png"),
    Accuracy: imagePath("chips/accuracy.png"),
    Location: imagePath("chips/location.png"),
  },
  searchHouse: imagePath("ui/searchbar-house.png"),
  reviewLaurelLeft: imagePath("ui/laurel-left.png"),
  reviewLaurelRight: imagePath("ui/laurel-right.png"),
};

export const nearbyStays = [
  { title: "Beautiful Studio with a view to die for", price: "₹23,600", rating: "4.91", image: imagePath("090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg"), imageAlt: "Private outdoor jacuzzi and lounge seating" },
  { title: "NAQAB - 1bhk with private pool", price: "₹42,218", rating: "4.95", image: imagePath("9be71047-fc52-438a-9270-75cb470f6752.jpeg"), imageAlt: "Bright bathroom with a private jacuzzi" },
  { title: "Greentique Luxury Flat with plunge pool, Calangute", price: "₹44,506", rating: "4.94", image: imagePath("a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg"), imageAlt: "Warm living room with sofa seating" },
  { title: "The Tropical Studio | 5 mins to Beach", price: "₹22,824", rating: "4.96", image: imagePath("fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg"), imageAlt: "Apartment courtyard swimming pool" },
  { title: "Luxury Casa Bella 1BHK with plunge pool, Calangute", price: "₹39,942", rating: "4.95", image: imagePath("c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg"), imageAlt: "Apartment building exterior" },
];

export const property: Property = {
  title: "Romantic Jacuzzi 1BHK Condominium | Mirashya UG10",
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
      src: imagePath("2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg"),
      alt: "Property living room",
      room: "Living room",
    },
    {
      id: 2,
      src: imagePath("70325367-cbae-4993-b560-18cd3f6edd53.jpeg"),
      alt: "Living room seating beside the private jacuzzi",
      room: "Living room",
    },
    {
      id: 3,
      src: imagePath("9be71047-fc52-438a-9270-75cb470f6752.jpeg"),
      alt: "Private jacuzzi beside the dark tiled wall",
      room: "Bathroom",
    },
    {
      id: 4,
      src: imagePath("67c61c6f-6260-4809-9510-0360e58a345d.jpeg"),
      alt: "Property bedroom",
      room: "Bedroom",
    },
    {
      id: 5,
      src: imagePath("23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg"),
      alt: "Property exterior",
      room: "Exterior",
    },
  ],
};