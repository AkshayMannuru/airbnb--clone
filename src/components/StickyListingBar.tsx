"use client";

import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { Property } from "@/types/property";

interface StickyListingBarProps {
  property: Property;
}

const sections = [
  { id: "photos", label: "Photos", href: "#photos" },
  { id: "amenities", label: "Amenities", href: "#amenities" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "location", label: "Location", href: "#location" },
];

function getTodayDate() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function getDefaultCheckoutDate(nights = 5) {
  const today = getTodayDate();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() + nights);
}

export default function StickyListingBar({ property }: StickyListingBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("photos");
  const [checkIn, setCheckIn] = useState<Date | null>(() => getTodayDate());
  const [checkOut, setCheckOut] = useState<Date | null>(() => getDefaultCheckoutDate(5));
  const [claimed, setClaimed] = useState(false);

  // Toggle bar visibility based on scroll depth
  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 420);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  // Scroll-Spy: detect which section is active as the user scrolls
  useEffect(() => {
    const sectionIds = ["photos", "amenities", "reviews", "location"];

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  // Sync dates with BookingCard
  useEffect(() => {
    function handleDatesChanged(e: Event) {
      const customEvent = e as CustomEvent<{ checkIn: Date | null; checkOut: Date | null; claimed?: boolean }>;
      if (customEvent.detail) {
        setCheckIn(customEvent.detail.checkIn);
        setCheckOut(customEvent.detail.checkOut);
        if (typeof customEvent.detail.claimed === "boolean") {
          setClaimed(customEvent.detail.claimed);
        }
      }
    }
    window.addEventListener("airbnb:dates-changed", handleDatesChanged);
    return () => window.removeEventListener("airbnb:dates-changed", handleDatesChanged);
  }, []);

  // Smooth scroll handler when a section link is clicked
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);

    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const pricePerNight = 5699;
  const nights = checkIn && checkOut ? Math.max(1, Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))) : 0;
  const rawTotal = pricePerNight * nights;
  const finalTotal = claimed ? Math.round(rawTotal * 0.9) : rawTotal;

  if (!isVisible) return null;

  return (
    <div className="sticky-listing-bar">
      <div className="sticky-listing-inner page-container">
        <nav className="sticky-section-nav" aria-label="Listing sections">
          {sections.map(({ id, label, href }) => (
            <a
              className={activeSection === id ? "is-active" : undefined}
              href={href}
              key={id}
              onClick={(e) => handleNavClick(e, id)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="sticky-reservation-summary">
          <div className="sticky-price-summary">
            {checkIn && checkOut && nights > 0 ? (
              <>
                <strong>₹{finalTotal.toLocaleString()}</strong>
                <span>for {nights} night{nights > 1 ? "s" : ""}</span>
              </>
            ) : (
              <>
                <strong>Add dates</strong>
                <span>for prices</span>
              </>
            )}
            <a href="#reviews" aria-label={`${property.rating} out of 5 from ${property.reviews} reviews`}>
              <Star size={13} fill="currentColor" aria-hidden="true" />
              {property.rating} · {property.reviews} reviews
            </a>
          </div>
          <a className="sticky-reserve-button" href="#reservation">Reserve</a>
        </div>
      </div>
    </div>
  );
}
