"use client";

import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { Property } from "@/types/property";

interface StickyListingBarProps {
  property: Property;
}

const sections = [
  { label: "Photos", href: "#photos" },
  { label: "Amenities", href: "#amenities" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function StickyListingBar({ property }: StickyListingBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 420);

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="sticky-listing-bar">
      <div className="sticky-listing-inner page-container">
        <nav className="sticky-section-nav" aria-label="Listing sections">
          {sections.map(({ label, href }, index) => (
            <a className={index === 0 ? "is-active" : undefined} href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="sticky-reservation-summary">
          <div className="sticky-price-summary">
            <strong>Add dates</strong>
            <span>for prices</span>
            <a href="#reviews" aria-label={`${property.rating} out of 5 from ${property.reviews} reviews`}>
              <Star size={12} fill="currentColor" aria-hidden="true" />
              {property.rating} · {property.reviews} reviews
            </a>
          </div>
          <a className="sticky-reserve-button" href="#reservation">Reserve</a>
        </div>
      </div>
    </div>
  );
}
