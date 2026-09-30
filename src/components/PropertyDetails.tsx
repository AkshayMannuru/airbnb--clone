"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  Baby,
  Bath,
  BedDouble,
  Box,
  BriefcaseBusiness,
  Building,
  Calendar,
  CarFront,
  CigaretteOff,
  Coffee,
  Compass,
  CookingPot,
  DoorOpen,
  Droplets,
  Dumbbell,
  Fan,
  Flame,
  Key,
  Microwave,
  Moon,
  PawPrint,
  Refrigerator,
  ShieldAlert,
  Shirt,
  Sparkles,
  Sun,
  Tag,
  Tv,
  Umbrella,
  Utensils,
  Video,
  Waves,
  Wifi,
  Wind,
  Wine,
  X,
} from "lucide-react";
import DateRangeCalendar from "@/components/DateRangeCalendar";
import SleepingArrangements from "@/components/SleepingArrangements";
import { listingMedia } from "@/data/property";
import type { Property } from "@/types/property";

interface PropertyDetailsProps {
  property: Property;
}

const categorizedAmenities = [
  {
    category: "Bathroom",
    items: [
      { icon: Wind, label: "Hairdryer" },
      { icon: Sparkles, label: "Cleaning products" },
      { icon: Droplets, label: "Shampoo" },
      { icon: Flame, label: "Hot water" },
      { icon: Bath, label: "Shower gel" },
      { icon: Bath, label: "Body wash" },
      { icon: Bath, label: "Conditioner" },
      { icon: Waves, label: "Private Jacuzzi tub" },
    ],
  },
  {
    category: "Bedroom and laundry",
    items: [
      { icon: Shirt, label: "Washing machine" },
      { icon: Tag, label: "Hangers" },
      { icon: BedDouble, label: "Bed linen" },
      { icon: Sun, label: "Iron" },
      { icon: Box, label: "Clothes storage" },
      { icon: Moon, label: "Room-darkening blinds" },
      { icon: Baby, label: "Cot" },
    ],
  },
  {
    category: "Entertainment",
    items: [
      { icon: Tv, label: "Smart TV" },
      { icon: Wifi, label: "High-speed Wifi (100+ Mbps)" },
    ],
  },
  {
    category: "Heating and cooling",
    items: [
      { icon: Fan, label: "Air conditioning" },
      { icon: Fan, label: "Ceiling fan" },
    ],
  },
  {
    category: "Home safety",
    items: [
      { icon: Video, label: "Exterior security cameras on property" },
      { icon: ShieldAlert, label: "Carbon monoxide alarm", unavailable: true },
      { icon: CigaretteOff, label: "Smoke alarm", unavailable: true },
    ],
  },
  {
    category: "Kitchen and dining",
    items: [
      { icon: CookingPot, label: "Full kitchen" },
      { icon: Refrigerator, label: "Fridge" },
      { icon: Refrigerator, label: "Freezer" },
      { icon: Microwave, label: "Microwave" },
      { icon: Utensils, label: "Cooking basics (Pots, pans, oil, salt)" },
      { icon: Utensils, label: "Crockery and cutlery" },
      { icon: Coffee, label: "Kettle & Coffee maker" },
      { icon: Wine, label: "Wine glasses" },
      { icon: Utensils, label: "Toaster & Blender" },
    ],
  },
  {
    category: "Location features",
    items: [
      { icon: DoorOpen, label: "Private entrance" },
      { icon: Compass, label: "Courtyard view" },
      { icon: Umbrella, label: "Minutes to Candolim Beach" },
    ],
  },
  {
    category: "Outdoor & Pool",
    items: [
      { icon: Waves, label: "Private plunge pool" },
      { icon: Sun, label: "Outdoor seating & Sun loungers" },
      { icon: Building, label: "Balcony with garden view" },
    ],
  },
  {
    category: "Parking and facilities",
    items: [
      { icon: CarFront, label: "Free parking on premises" },
      { icon: Dumbbell, label: "Gym (Treadmill, exercise bike, free weights)" },
      { icon: Building, label: "Building elevator / Lift" },
    ],
  },
  {
    category: "Services",
    items: [
      { icon: PawPrint, label: "Pets allowed" },
      { icon: BriefcaseBusiness, label: "Dedicated workspace" },
      { icon: Calendar, label: "Long-term stays allowed" },
      { icon: Sparkles, label: "Cleaning available during stay" },
      { icon: Key, label: "Self check-in with building staff" },
    ],
  },
];

const featuredAmenities = [
  { icon: CookingPot, label: "Kitchen" },
  { icon: Wifi, label: "Wifi" },
  { icon: BriefcaseBusiness, label: "Dedicated workspace" },
  { icon: CarFront, label: "Free parking on premises" },
  { icon: Waves, label: "Pool" },
  { icon: Bath, label: "Hot tub" },
  { icon: PawPrint, label: "Pets allowed" },
  { icon: Video, label: "Exterior security cameras on property" },
  { icon: ShieldAlert, label: "Carbon monoxide alarm", unavailable: true },
  { icon: CigaretteOff, label: "Smoke alarm", unavailable: true },
];

export default function PropertyDetails({ property }: PropertyDetailsProps) {
  const [mounted, setMounted] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [amenitiesModalOpen, setAmenitiesModalOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (amenitiesModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [amenitiesModalOpen]);

  return (
    <div className="property-details">
      <section className="listing-overview" aria-labelledby="overview-heading">
        <div className="overview-copy">
          <h2 id="overview-heading">Entire serviced apartment in Candolim, India</h2>
          <p>{property.guests} guests <span aria-hidden="true">·</span> {property.bedrooms} bedroom <span aria-hidden="true">·</span> {property.beds} bed <span aria-hidden="true">·</span> {property.bathrooms} bathroom</p>
        </div>
      </section>

      <section className="guest-favorite-card" aria-label={`Guest favorite, rated ${property.rating} from ${property.reviews} reviews`}>
        <div className="favorite-label">
          <Image className="laurel-img" src={listingMedia.reviewLaurelLeft} alt="" width={28} height={38} aria-hidden="true" />
          <strong>Guest<br />favourite</strong>
          <Image className="laurel-img" src={listingMedia.reviewLaurelLeft} alt="" width={28} height={38} aria-hidden="true" style={{ transform: "scaleX(-1)" }} />
        </div>
        <p className="favorite-caption">One of the most loved homes on Airbnb,<br /> according to guests</p>
        <div className="favorite-score">
          <strong>{property.rating}</strong>
          <span aria-label="5 stars">★★★★★</span>
        </div>
        <div className="favorite-reviews">
          <strong>{property.reviews}</strong>
          <span>Reviews</span>
        </div>
      </section>

      <section className="host-summary" id="host" aria-labelledby="host-heading">
        <Image className="host-avatar" src={listingMedia.hostAvatar} alt={`${property.hostName}, host`} width={58} height={58} />
        <div className="host-copy">
          <h2 id="host-heading">Hosted by {property.hostName}</h2>
          <p>2 years hosting</p>
        </div>
      </section>

      <section className="listing-highlights" aria-label="Stay highlights">
        <article className="listing-highlight">
          <Flame size={24} strokeWidth={1.7} aria-hidden="true" />
          <div><h3>Outdoor entertainment</h3><p>The pool and alfresco dining are great for summer trips.</p></div>
        </article>
        <article className="listing-highlight">
          <Fan size={24} strokeWidth={1.7} aria-hidden="true" />
          <div><h3>Designed for staying cool</h3><p>Beat the heat with the A/C and ceiling fan.</p></div>
        </article>
        <article className="listing-highlight">
          <DoorOpen size={24} strokeWidth={1.7} aria-hidden="true" />
          <div><h3>Self check-in</h3><p>You can check in with the building staff.</p></div>
        </article>
      </section>

      <section className="detail-section description-section" aria-labelledby="description-heading">
        <h2 id="description-heading">About this place</h2>
        <div className="translation-note">
          {showOriginal ? "Showing original English text." : "Some info has been automatically translated."}{" "}
          <button className="inline-link" type="button" onClick={() => setShowOriginal(!showOriginal)}>
            {showOriginal ? "Show translation" : "Show original"}
          </button>
        </div>
        <p>
          🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafes, restaurants, and nightlife 🍹
          {showFullDesc && (
            <span>
              , this property offers the ultimate blend of convenience and luxury. Experience peaceful mornings on the private balcony and relaxing evenings in your private plunge pool. Fully equipped with kitchen essentials, air conditioning, and daily maintenance support.
            </span>
          )}
        </p>
        <button className="inline-link" type="button" onClick={() => setShowFullDesc(!showFullDesc)} aria-label="Read more about this place">
          {showFullDesc ? "Show less" : "Show more"} <span aria-hidden="true">→</span>
        </button>
      </section>

      <section className="detail-section sleep-section" aria-labelledby="sleep-heading">
        <h2 id="sleep-heading">Where you&apos;ll sleep</h2>
        <SleepingArrangements images={property.images} />
      </section>

      <section className="detail-section amenities-section" id="amenities" aria-labelledby="amenities-heading">
        <h2 id="amenities-heading">What this place offers</h2>
        <div className="amenities-list">
          {featuredAmenities.map((item) => (
            <Amenity key={item.label} icon={item.icon} label={item.label} unavailable={item.unavailable} />
          ))}
        </div>
        <button
          className="outline-button amenities-button"
          type="button"
          onClick={() => setAmenitiesModalOpen(true)}
          aria-label="Show all 50 amenities"
        >
          Show all 50 amenities
        </button>

        {mounted && amenitiesModalOpen && createPortal(
          <div className="airbnb-modal-backdrop" onClick={() => setAmenitiesModalOpen(false)}>
            <div className="airbnb-modal-card amenities-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="amenities-modal-header">
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setAmenitiesModalOpen(false)}
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="amenities-modal-body">
                <h2 className="amenities-modal-title">What this place offers</h2>

                {categorizedAmenities.map((group) => (
                  <div key={group.category} className="amenity-category-block">
                    <h3 className="amenity-category-title">{group.category}</h3>
                    <div className="amenity-rows-list">
                      {group.items.map((item) => {
                        const IconComponent = item.icon;
                        return (
                          <div
                            key={item.label}
                            className={`amenity-row-item${item.unavailable ? " unavailable" : ""}`}
                          >
                            <div className="amenity-row-icon">
                              <IconComponent size={24} strokeWidth={1.5} />
                            </div>
                            <span className="amenity-row-label">
                              {item.unavailable ? <s>{item.label}</s> : item.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
      </section>

      <DateRangeCalendar />
    </div>
  );
}

interface AmenityProps {
  icon: typeof CookingPot;
  label: string;
  unavailable?: boolean;
}

function Amenity({ icon: Icon, label, unavailable = false }: AmenityProps) {
  return (
    <div className={`amenity-item${unavailable ? " amenity-unavailable" : ""}`}>
      <Icon size={24} strokeWidth={1.65} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}