export interface TripItem {
  id: string;
  title: string;
  location: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: string;
  totalPrice: string;
  status: "Confirmed" | "Cancelled";
  image: string;
  host: string;
  confirmationCode: string;
  bookedAt: string;
}

export interface WishlistItem {
  id: string;
  title: string;
  location: string;
  price: string;
  rating: string;
  image: string;
}

const TRIPS_KEY = "airbnb_clone_user_trips";
const WISHLIST_KEY = "airbnb_clone_user_wishlist";

const defaultTrips: TripItem[] = [
  {
    id: "trip-default-1",
    title: "Romantic Jacuzzi 1BHK Condominium | Mirashya UG10",
    location: "Candolim, Goa, India",
    checkIn: "14 Oct 2026",
    checkOut: "19 Oct 2026",
    nights: 5,
    guests: "2 guests, 1 infant",
    totalPrice: "₹28,495",
    status: "Confirmed",
    image: "/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg",
    host: "Mirashya Homes",
    confirmationCode: "HM-GOA-2026-8941",
    bookedAt: "Sep 2026",
  },
];

const defaultWishlist: WishlistItem[] = [
  {
    id: "stay-main",
    title: "Romantic Jacuzzi 1BHK Condominium | Mirashya UG10",
    location: "Candolim, Goa, India",
    price: "₹5,699 / night",
    rating: "4.95 ★",
    image: "/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg",
  },
  {
    id: "stay-1",
    title: "Beautiful Studio with a view to die for",
    location: "Candolim, Goa",
    price: "₹23,600 / night",
    rating: "4.91 ★",
    image: "/assets/images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg",
  },
  {
    id: "stay-2",
    title: "NAQAB - 1bhk with private pool",
    location: "Candolim, Goa",
    price: "₹42,218 / night",
    rating: "4.95 ★",
    image: "/assets/images/9be71047-fc52-438a-9270-75cb470f6752.jpeg",
  },
];

// TRIPS FUNCTIONS
export function getStoredTrips(): TripItem[] {
  if (typeof window === "undefined") return defaultTrips;
  try {
    const raw = localStorage.getItem(TRIPS_KEY);
    if (!raw) {
      localStorage.setItem(TRIPS_KEY, JSON.stringify(defaultTrips));
      return defaultTrips;
    }
    return JSON.parse(raw);
  } catch {
    return defaultTrips;
  }
}

export function saveTrip(trip: TripItem): void {
  if (typeof window === "undefined") return;
  try {
    const trips = getStoredTrips();
    const updated = [trip, ...trips];
    localStorage.setItem(TRIPS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("airbnb:trips-updated", { detail: updated }));
  } catch (err) {
    console.error("Failed to save trip", err);
  }
}

export function cancelTrip(id: string): void {
  if (typeof window === "undefined") return;
  try {
    const trips = getStoredTrips();
    const updated = trips.filter((t) => t.id !== id);
    localStorage.setItem(TRIPS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("airbnb:trips-updated", { detail: updated }));
  } catch (err) {
    console.error("Failed to cancel trip", err);
  }
}

// WISHLIST FUNCTIONS
export function getStoredWishlist(): WishlistItem[] {
  if (typeof window === "undefined") return defaultWishlist;
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    if (!raw) {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(defaultWishlist));
      return defaultWishlist;
    }
    return JSON.parse(raw);
  } catch {
    return defaultWishlist;
  }
}

export function toggleWishlistItem(item: WishlistItem): boolean {
  if (typeof window === "undefined") return false;
  try {
    const wishlist = getStoredWishlist();
    const exists = wishlist.some((w) => w.id === item.id || w.title === item.title);
    let updated: WishlistItem[];
    if (exists) {
      updated = wishlist.filter((w) => w.id !== item.id && w.title !== item.title);
    } else {
      updated = [item, ...wishlist];
    }
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("airbnb:wishlist-updated", { detail: updated }));
    return !exists;
  } catch {
    return false;
  }
}

export function isItemInWishlist(id: string, title?: string): boolean {
  const wishlist = getStoredWishlist();
  return wishlist.some((w) => w.id === id || (title && w.title === title));
}
