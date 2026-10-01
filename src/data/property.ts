import type { Property, PropertyImage } from "@/types/property";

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

export const propertyPhotoCategories = [
  { name: "Living room 1", subtitle: "Sofa · Air conditioning · Ceiling fan · TV", icon: imagePath("2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg") },
  { name: "Living room 2", subtitle: "Ceiling fan · Hot tub", icon: imagePath("090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg") },
  { name: "Full kitchen", subtitle: "Freezer · Fridge · Blender · Cooker · Cooking basics · Kettle · Microwave · Toaster · Wine glasses · Coffee · Crockery and cutlery", icon: imagePath("9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg") },
  { name: "Bedroom", subtitle: "Double bed · Air conditioning · Bed linen · Ceiling fan · Clothes storage · Cot · Hangers · Iron · Room-darkening blinds · Cleaning available during stay · Cleaning products · Long-term stays allowed · Private entrance · Wifi", icon: imagePath("67c61c6f-6260-4809-9510-0360e58a345d.jpeg") },
  { name: "Full bathroom", subtitle: "Hot water · Jacuzzi · Body wash · Conditioner · Hair dryer · Shampoo · Shower gel", icon: imagePath("56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg") },
  { name: "Gym", subtitle: "Free weights · Treadmill · Exercise bike · Fitness equipment", icon: imagePath("a45feaa2-b607-4092-83ac-5fd4b2894959.jpeg") },
  { name: "Exterior", subtitle: "Building entrance · Courtyard · Architecture", icon: imagePath("23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg") },
  { name: "Pool", subtitle: "Plunge pool · Outdoor seating · Sun loungers", icon: imagePath("fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg") },
  { name: "Additional photos", subtitle: "Balcony · Terrace view · Interior details", icon: imagePath("090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg") },
];

const photoAssets = [
  "2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg", // 0 - Main Hero Image
  "090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg", // 1 - 2nd Hero Image (Requested Lounge Photo)
  "9be71047-fc52-438a-9270-75cb470f6752.jpeg", // 2 - 3rd Hero Image (Jacuzzi Tub)
  "67c61c6f-6260-4809-9510-0360e58a345d.jpeg", // 3 - 4th Hero Image (Bedroom)
  "c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg", // 4 - 5th Hero Image (Exact Building Close-up Photo)
  "70325367-cbae-4993-b560-18cd3f6edd53.jpeg", // 5
  "56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg", // 6
  "97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg", // 7
  "9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg", // 8
  "23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg", // 9
  "fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg", // 10
  "a45feaa2-b607-4092-83ac-5fd4b2894959.jpeg", // 11
  "a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg", // 12
  "f1da1c3d-0d10-481e-9b63-c71f9073f30b.jpeg", // 13
];

const categoriesList = [
  { category: "Living room 1", room: "Living room 1", count: 5 },
  { category: "Living room 2", room: "Living room 2", count: 5 },
  { category: "Full kitchen", room: "Kitchen", count: 5 },
  { category: "Bedroom", room: "Bedroom", count: 5 },
  { category: "Full bathroom", room: "Bathroom", count: 5 },
  { category: "Gym", room: "Gym", count: 5 },
  { category: "Exterior", room: "Exterior", count: 5 },
  { category: "Pool", room: "Pool", count: 4 },
  { category: "Additional photos", room: "Additional", count: 4 },
];

const photoDescriptions: Record<string, string[]> = {
  "Living room 1": [
    "Living room with a sofa, dining table, and warm wood details",
    "Spacious living area with natural ambient lighting",
    "Cozy lounge seating area with accent lighting",
    "Living room layout showcasing open floor design",
    "Main sofa and coffee table in living room 1",
  ],
  "Living room 2": [
    "Living room seating beside the private jacuzzi",
    "Jacuzzi view from living room 2 lounge",
    "Dark tiled wall seating in living room 2",
    "Lounge chairs in private jacuzzi area",
    "Side view of living room 2 seating space",
  ],
  "Full kitchen": [
    "Kitchen counter opening onto the living area",
    "Full kitchen equipped with modern appliances",
    "Kitchen breakfast bar with seating",
    "Cooking area with wooden cabinetry",
    "Kitchen view showing microwave and coffee setup",
  ],
  "Bedroom": [
    "Bedroom with a double bed and soft natural light",
    "Bedroom with a neatly made double bed",
    "Bedroom with a double bed and a bright window",
    "Master bedroom with warm wood flooring",
    "Comfortable bedroom space with bedside lamps",
  ],
  "Full bathroom": [
    "Private jacuzzi beside the dark tiled wall",
    "Bathroom with a freestanding jacuzzi tub",
    "Jacuzzi tub and tiled bathroom interior",
    "Modern bathroom vanity and tub setup",
    "Ensuite bathroom featuring premium fixtures",
  ],
  "Gym": [
    "Fitness center with workout equipment",
    "Cardio machines and weights in gym room",
    "Well-equipped fitness area for guests",
    "Facilities lounge and fitness zone",
    "Gym view showing exercise equipment",
  ],
  "Exterior": [
    "Close exterior view of the apartment building",
    "Wide aerial view of the apartment building",
    "Exterior architecture of Mirashya Condominiums",
    "Front entrance view of the building complex",
    "Lush landscape surrounding the apartment building",
  ],
  "Pool": [
    "Outdoor jacuzzi with lounge seating",
    "Private plunge pool in the apartment courtyard",
    "Sun loungers by the swimming pool area",
    "Courtyard plunge pool surrounded by tropical greenery",
  ],
  "Additional photos": [
    "Evening pool lighting in the courtyard",
    "Private balcony view of tropical greenery",
    "Sunset view over Candolim neighborhood",
    "Detail view of condominium amenities",
  ],
};

let currentGlobalIndex = 0;

export const propertyPhotos: PropertyImage[] = categoriesList.flatMap(({ category, room, count }) => {
  const descriptions = photoDescriptions[category] || [];
  return Array.from({ length: count }, (_, i) => {
    const idx = currentGlobalIndex++;
    const assetName = photoAssets[idx % photoAssets.length];
    const isExteriorShort = assetName.includes("c904e1ab") || assetName.includes("23ea6621");
    return {
      id: idx + 1,
      globalIndex: idx,
      index: idx,
      src: imagePath(assetName),
      alt: descriptions[i] || `${category} photo ${i + 1}`,
      room,
      category,
      width: 1440,
      height: isExteriorShort ? 808 : 1080,
    };
  });
});

export const heroPhotoIds = [1, 2, 3, 4, 5] as const;
export const heroPhotoIndexes = [0, 1, 2, 3, 4];
export const heroPhotos = heroPhotoIndexes.map((index) => propertyPhotos[index]);

const photoById = (id: number) => propertyPhotos.find((photo) => photo.id === id) || propertyPhotos[0];

export const nearbyStays = [
  { title: "Beautiful Studio with a view to die for", price: "₹23,600", rating: "4.91", image: "/assets/images/ref_p1_stay1.jpeg", imageAlt: "Beautiful Studio with a view to die for" },
  { title: "NAQAB - 1bhk with private pool", price: "₹42,218", rating: "4.95", image: "/assets/images/ref_p1_stay2.jpeg", imageAlt: "NAQAB - 1bhk with private pool" },
  { title: "Greentique Luxury Flat with plunge pool, Calangute", price: "₹44,506", rating: "4.94", image: "/assets/images/ref_p1_stay3.jpeg", imageAlt: "Greentique Luxury Flat with plunge pool, Calangute" },
  { title: "The Tropical Studio | 5 mins to Beach", price: "₹22,824", rating: "4.96", image: "/assets/images/ref_p1_stay4.jpeg", imageAlt: "The Tropical Studio | 5 mins to Beach" },
  { title: "Luxury Casa Bella 1BHK with plunge pool, Calangute", price: "₹39,942", rating: "4.95", image: "/assets/images/ref_p1_stay5.jpeg", imageAlt: "Luxury Casa Bella 1BHK with plunge pool, Calangute" },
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

  images: propertyPhotos,
};