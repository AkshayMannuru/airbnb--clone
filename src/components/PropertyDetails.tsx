"use client";

import { useState } from "react";
import Image from "next/image";
import { Bath, BriefcaseBusiness, CarFront, CookingPot, DoorOpen, Fan, Flame, PawPrint, ShieldAlert, Video, Waves, Wifi, CigaretteOff, X } from "lucide-react";
import DateRangeCalendar from "@/components/DateRangeCalendar";
import SleepingArrangements from "@/components/SleepingArrangements";
import { listingMedia } from "@/data/property";
import type { Property } from "@/types/property";

interface PropertyDetailsProps {
  property: Property;
}

const allAmenities = [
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
  { icon: Fan, label: "Air conditioning" },
  { icon: Fan, label: "Ceiling fan" },
  { icon: Bath, label: "Hair dryer" },
  { icon: Bath, label: "Shampoo & Body wash" },
];

export default function PropertyDetails({ property }: PropertyDetailsProps) {
  const [showOriginal, setShowOriginal] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [amenitiesModalOpen, setAmenitiesModalOpen] = useState(false);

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
          {allAmenities.slice(0, 10).map((item) => (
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

        {amenitiesModalOpen && (
          <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label="All amenities" style={{ background: "#fff", color: "#222" }}>
            <div style={{ width: "min(100% - 48px, 780px)", margin: "40px auto", padding: "32px", background: "#fff", borderRadius: "16px", maxHeight: "85vh", overflowY: "auto", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <h2 style={{ margin: 0, fontSize: "24px", fontWeight: 600 }}>What this place offers</h2>
                <button type="button" onClick={() => setAmenitiesModalOpen(false)} style={{ border: 0, background: "transparent", cursor: "pointer" }}>
                  <X size={24} />
                </button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 24px" }}>
                {allAmenities.map((item) => (
                  <Amenity key={item.label} icon={item.icon} label={item.label} unavailable={item.unavailable} />
                ))}
              </div>
            </div>
          </div>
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