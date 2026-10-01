"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  House,
  KeyRound,
  Shield,
  UserRound,
  X,
  Search,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Sparkles,
  Heart,
} from "lucide-react";
import { listingMedia, propertyPhotos, heroPhotos } from "@/data/property";
import type { Property } from "@/types/property";
import { saveTrip, toggleWishlistItem, isItemInWishlist } from "@/utils/userStore";

interface ListingBottomSectionsProps {
  property: Property;
}

const coHosts = [
  { name: "Sharath", avatar: "/assets/images/avatars/co1.jpg" },
  { name: "Aman Dev Pahwa", avatar: "/assets/images/avatars/co2.jpg" },
  { name: "Maria Karen Priyanka", avatar: "/assets/images/avatars/co3.jpg" },
  { name: "Simran", avatar: "/assets/images/avatars/rev1.jpeg" },
  { name: "Pallavi", avatar: "/assets/images/avatars/rev3.jpeg" },
  { name: "Sanyukta", avatar: "/assets/images/avatars/rev5.jpeg" },
  { name: "Shruti", initial: "S", bg: "#fce8ee", color: "#e31c59" },
  { name: "Amisha", initial: "A", bg: "#e8f2fe", color: "#1a73e8" },
];

// Extended array of nearby stays for 2-page carousel matching reference screenshots exactly
const allNearbyStays = [
  // Page 1 (1 / 2)
  [
    { id: "stay-1", title: "Beautiful Studio with a view to die for", price: "₹23,600", rating: "4.91", image: "/assets/images/ref_p1_stay1.jpeg", imageAlt: "Beautiful Studio with a view to die for" },
    { id: "stay-2", title: "NAQAB - 1bhk with private pool", price: "₹42,218", rating: "4.95", image: "/assets/images/ref_p1_stay2.jpeg", imageAlt: "NAQAB - 1bhk with private pool" },
    { id: "stay-3", title: "Greentique Luxury Flat with plunge pool, Calangute", price: "₹44,506", rating: "4.94", image: "/assets/images/ref_p1_stay3.jpeg", imageAlt: "Greentique Luxury Flat with plunge pool, Calangute" },
    { id: "stay-4", title: "The Tropical Studio | 5 mins to Beach", price: "₹22,824", rating: "4.96", image: "/assets/images/ref_p1_stay4.jpeg", imageAlt: "The Tropical Studio | 5 mins to Beach" },
    { id: "stay-5", title: "Luxury Casa Bella 1BHK with plunge pool, Calangute", price: "₹39,942", rating: "4.95", image: "/assets/images/ref_p1_stay5.jpeg", imageAlt: "Luxury Casa Bella 1BHK with plunge pool, Calangute" },
  ],
  // Page 2 (2 / 2)
  [
    { id: "stay-6", title: "The Tropical Studio | 5 mins to Beach", price: "₹22,824", rating: "4.96", image: "/assets/images/ref_p2_stay1.jpeg", imageAlt: "The Tropical Studio | 5 mins to Beach" },
    { id: "stay-7", title: "Luxury Casa Bella 1BHK with plunge pool, Calangute", price: "₹39,942", rating: "4.95", image: "/assets/images/ref_p2_stay2.jpeg", imageAlt: "Luxury Casa Bella 1BHK with plunge pool, Calangute" },
    { id: "stay-8", title: "Kanso by Earthen Window | Jacuzzi | Terrace | Pool", price: "₹45,648", rating: "5.0", image: "/assets/images/ref_p2_stay3.jpeg", imageAlt: "Kanso by Earthen Window | Jacuzzi | Terrace | Pool" },
    { id: "stay-9", title: "Luxury Apt | Private Pool | 6 Mins from Beach", price: "₹48,786", rating: "4.93", image: "/assets/images/ref_p2_stay4.jpeg", imageAlt: "Luxury Apt | Private Pool | 6 Mins from Beach" },
    { id: "stay-10", title: "Serendipity Cottage - Calm Stay in Calangute-Baga.", price: "₹22,824", rating: "4.92", image: "/assets/images/ref_p2_stay5.jpeg", imageAlt: "Serendipity Cottage - Calm Stay in Calangute-Baga." },
  ],
];

// Points of Interest near listing for location search
const pointsOfInterest = [
  { id: 1, name: "Candolim Beach", category: "Beaches", distance: "0.8 km", note: "Main sandy beach strip with watersports & sunset cafes" },
  { id: 2, name: "Fisherman's Cove", category: "Dining", distance: "0.5 km", note: "Renowned Goan seafood & live acoustic performances" },
  { id: 3, name: "Fort Aguada & Lighthouse", category: "Attractions", distance: "4.2 km", note: "17th-century Portuguese fortress commanding Arabian Sea views" },
  { id: 4, name: "De Goa Supermarket", category: "Shopping", distance: "0.3 km", note: "Local gourmet snacks, beverages & daily essentials" },
  { id: 5, name: "Calangute Beach Promenade", category: "Beaches", distance: "2.5 km", note: "Bustling beach walk with popular beach shacks & craft stalls" },
  { id: 6, name: "Sinquerim Beach Cove", category: "Beaches", distance: "3.1 km", note: "Scenic quiet beach known for dolphin spotting trips" },
];

const quickQuestions = [
  "Is early check-in or late checkout available?",
  "Can you arrange airport pickup from MOPA / Dabolim?",
  "Is high-speed Wi-Fi suitable for video calls?",
  "Is private parking space suitable for an SUV?",
];

export default function ListingBottomSections({ property }: ListingBottomSectionsProps) {
  const [mounted, setMounted] = useState(false);

  // Map state
  const [zoomLevel, setZoomLevel] = useState(1.0);
  const [activePoi, setActivePoi] = useState<typeof pointsOfInterest[0] | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [poiSearchQuery, setPoiSearchQuery] = useState("");
  const [selectedPoiCategory, setSelectedPoiCategory] = useState<string>("All");

  // Host Message state
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [hostMessageText, setHostMessageText] = useState(
    "Hi Mirashya Homes, I'm interested in staying at your Romantic Jacuzzi 1BHK Condominium. Could you please confirm if early check-in is available?"
  );
  const [contactMethod, setContactMethod] = useState<"airbnb" | "whatsapp">("airbnb");
  const [messageAlert, setMessageAlert] = useState<{ open: boolean; title: string; message: string } | null>(null);

  // Things to know modals state
  const [cancellationModalOpen, setCancellationModalOpen] = useState(false);
  const [houseRulesModalOpen, setHouseRulesModalOpen] = useState(false);
  const [safetyModalOpen, setSafetyModalOpen] = useState(false);

  // Carousel & Wishlist state
  const [nearbyPage, setNearbyPage] = useState<number>(0);
  const [savedStays, setSavedStays] = useState<Record<string, boolean>>({});
  const [selectedNearbyStay, setSelectedNearbyStay] = useState<typeof allNearbyStays[0][0] | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-dismiss top-right toast after 4 seconds
  useEffect(() => {
    if (messageAlert?.open) {
      const timer = setTimeout(() => {
        setMessageAlert(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [messageAlert]);

  // Lock body scroll when modals are active
  useEffect(() => {
    if (
      searchModalOpen ||
      messageModalOpen ||
      cancellationModalOpen ||
      houseRulesModalOpen ||
      safetyModalOpen ||
      !!selectedNearbyStay
    ) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [
    searchModalOpen,
    messageModalOpen,
    cancellationModalOpen,
    houseRulesModalOpen,
    safetyModalOpen,
    selectedNearbyStay,
  ]);

  // Handle Escape key to close open modals
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSearchModalOpen(false);
        setMessageModalOpen(false);
        setMessageAlert(null);
        setCancellationModalOpen(false);
        setHouseRulesModalOpen(false);
        setSafetyModalOpen(false);
        setSelectedNearbyStay(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Map Zoom Handlers
  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(2.0, Math.round((prev + 0.25) * 100) / 100));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(0.75, Math.round((prev - 0.25) * 100) / 100));
  };

  const handleResetZoom = () => {
    setZoomLevel(1.0);
    setActivePoi(null);
  };

  // Quick Question Chip click
  const handleAddQuickQuestion = (q: string) => {
    if (!hostMessageText.includes(q)) {
      setHostMessageText((prev) => (prev.trim() ? `${prev.trim()}\n\n${q}` : q));
    }
  };

  // Send message to host handler
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hostMessageText.trim()) return;

    setMessageModalOpen(false);
    setMessageAlert({
      open: true,
      title: "Message Sent to Mirashya Homes! 🎉",
      message: `Your message has been delivered to host Mirashya Homes via ${
        contactMethod === "whatsapp" ? "WhatsApp" : "Airbnb Messaging"
      }. Mirashya Homes typically responds within an hour.`,
    });
  };

  // Toggle wishlist save state
  const toggleSaveStay = (stay: typeof allNearbyStays[0][0]) => {
    const isNowSaved = toggleWishlistItem({
      id: stay.id,
      title: stay.title,
      location: "Candolim, Goa",
      price: stay.price,
      rating: `${stay.rating} ★`,
      image: stay.image,
    });
    setSavedStays((prev) => ({ ...prev, [stay.id]: isNowSaved }));

    setMessageAlert({
      open: true,
      title: isNowSaved ? "Saved to Wishlist! ❤️" : "Removed from Wishlist 💔",
      message: isNowSaved
        ? `Added "${stay.title}" to your saved wishlists. You can view all your saved stays anytime from "Wishlists" in the menu.`
        : `Removed "${stay.title}" from your saved wishlists.`,
    });
  };

  // Filtered POIs for location search modal
  const filteredPois = pointsOfInterest.filter((poi) => {
    const matchesCategory = selectedPoiCategory === "All" || poi.category === selectedPoiCategory;
    const matchesQuery =
      poi.name.toLowerCase().includes(poiSearchQuery.toLowerCase()) ||
      poi.note.toLowerCase().includes(poiSearchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const currentStaysBatch = allNearbyStays[nearbyPage];

  return (
    <div className="listing-bottom-sections">
      {/* 1. LOCATION & INTERACTIVE MAP SECTION */}
      <section className="bottom-section location-section" id="location" aria-labelledby="location-heading">
        <h2 id="location-heading">Where you&apos;ll be</h2>
        <p className="location-label">
          {activePoi ? `${property.location} · Near ${activePoi.name} (${activePoi.distance})` : property.location}
        </p>

        <div className="map-placeholder map-placeholder-wide" role="region" aria-label={`Interactive map of ${property.location}`}>
          {/* Zoom Level Indicator Badge */}
          <span className="map-zoom-badge" aria-label={`Zoom level ${Math.round(zoomLevel * 100)} percent`}>
            {Math.round(zoomLevel * 100)}%
          </span>

          {/* Scalable Map Viewport */}
          <div
            className="map-canvas-viewport"
            style={{
              transform: `scale(${zoomLevel})`,
            }}
          >
            <span className="map-road map-road-one" />
            <span className="map-road map-road-two" />
            <span className="map-park map-park-one" />
            <span className="map-park map-park-two" />
            <span className="map-pin" title="Listing Location: Candolim, Goa">
              <House size={26} aria-hidden="true" />
            </span>
          </div>

          {/* Search Button (Opens POI Modal) */}
          <button
            className="map-search-button"
            type="button"
            onClick={() => setSearchModalOpen(true)}
            aria-label="Search places near this area"
            title="Search nearby beaches, cafes, and landmarks"
          >
            <span>⌕</span>
          </button>

          {/* Zoom In & Zoom Out Controls */}
          <div className="map-zoom-controls" aria-label="Map zoom controls">
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoomLevel >= 2.0}
              aria-label="Zoom in"
              title="Zoom in map"
            >
              +
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoomLevel <= 0.75}
              aria-label="Zoom out"
              title="Zoom out map"
            >
              −
            </button>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
          <p className="location-note" style={{ margin: 0 }}>
            {activePoi ? (
              <>
                Highlighted relative to <strong>{activePoi.name}</strong> ({activePoi.distance} away).
              </>
            ) : (
              "Exact location will be provided after booking."
            )}
          </p>
          {(zoomLevel !== 1.0 || activePoi) && (
            <button
              type="button"
              onClick={handleResetZoom}
              style={{
                border: 0,
                background: "transparent",
                fontSize: "13px",
                fontWeight: 600,
                textDecoration: "underline",
                cursor: "pointer",
                color: "#222",
              }}
            >
              Reset Map
            </button>
          )}
        </div>

        <div className="neighborhood-highlights">
          <h3>Neighbourhood highlights</h3>
          <p>
            Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafes, and popular Goan attractions.
          </p>
          <button className="inline-link" type="button" onClick={() => setSearchModalOpen(true)}>
            Explore nearby places <span aria-hidden="true">›</span>
          </button>
        </div>
      </section>

      {/* 2. MEET YOUR HOST & MESSAGE HOST SECTION */}
      <section className="bottom-section meet-host-section" id="host" aria-labelledby="meet-host-heading">
        <h2 id="meet-host-heading">Meet your host</h2>
        <div className="host-layout">
          <div className="host-profile-column">
            <article className="host-profile-card">
              <Image className="host-logo-avatar" src={listingMedia.hostAvatar} alt="Mirashya Homes" width={120} height={120} />
              <h3>Mirashya<br />Homes</h3>
              <p>Host</p>
              <div className="host-profile-stats">
                <strong>1,463</strong><span>Reviews</span>
                <strong>4.68★</strong><span>Rating</span>
                <strong>2</strong><span>Years hosting</span>
              </div>
            </article>
            <ul className="host-facts">
              <li><UserRound size={18} aria-hidden="true" />Born in the 80s</li>
              <li><House size={18} aria-hidden="true" />Where I went to school: NMAM CoA</li>
            </ul>
          </div>

          <div className="host-extra-column">
            <h3>Co-Hosts</h3>
            <ul className="co-host-list">
              {coHosts.map((host) => (
                <li key={host.name}>
                  {host.avatar ? (
                    <Image
                      className="co-host-avatar"
                      src={host.avatar}
                      alt={`${host.name}, co-host`}
                      width={40}
                      height={40}
                    />
                  ) : (
                    <span
                      className="co-host-initial-badge"
                      style={{ backgroundColor: host.bg, color: host.color }}
                    >
                      {host.initial}
                    </span>
                  )}
                  <span>{host.name}</span>
                </li>
              ))}
            </ul>

            <div className="host-details">
              <h3>Host details</h3>
              <p>Response rate: 100%</p>
              <p>Responds within an hour</p>

              {/* Message Host Action Button */}
              <button
                className="outline-button message-host-button"
                type="button"
                onClick={() => setMessageModalOpen(true)}
              >
                Message host
              </button>

              <p className="host-contact-note">
                <Shield size={15} aria-hidden="true" />
                To help protect your payment, always use Airbnb to send money and communicate with hosts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THINGS TO KNOW SECTION */}
      <section className="bottom-section things-to-know-section" aria-labelledby="things-to-know-heading">
        <h2 id="things-to-know-heading">Things to know</h2>
        <div className="things-to-know-grid">
          <article>
            <CalendarDays size={22} aria-hidden="true" />
            <h3>Cancellation policy</h3>
            <p>Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.</p>
            <p>Review this host&apos;s full policy for details.</p>
            <button
              className="inline-link"
              type="button"
              onClick={() => setCancellationModalOpen(true)}
              style={{ border: 0, background: "transparent", cursor: "pointer", padding: 0 }}
            >
              Learn more <span aria-hidden="true">›</span>
            </button>
          </article>
          <article>
            <KeyRound size={22} aria-hidden="true" />
            <h3>House rules</h3>
            <p>Check-in after 2:00 pm</p>
            <p>Checkout before 11:00 am</p>
            <p>{property.guests} guests maximum</p>
            <button
              className="inline-link"
              type="button"
              onClick={() => setHouseRulesModalOpen(true)}
              style={{ border: 0, background: "transparent", cursor: "pointer", padding: 0 }}
            >
              Learn more <span aria-hidden="true">›</span>
            </button>
          </article>
          <article>
            <Shield size={22} aria-hidden="true" />
            <h3>Safety &amp; property</h3>
            <p>Carbon monoxide alarm not reported</p>
            <p>Smoke alarm not reported</p>
            <p>Exterior security cameras on property</p>
            <button
              className="inline-link"
              type="button"
              onClick={() => setSafetyModalOpen(true)}
              style={{ border: 0, background: "transparent", cursor: "pointer", padding: 0 }}
            >
              Learn more <span aria-hidden="true">›</span>
            </button>
          </article>
        </div>
      </section>

      {/* 4. MORE STAYS NEARBY CAROUSEL SECTION */}
      <section className="bottom-section nearby-stays-section" aria-labelledby="nearby-stays-heading">
        <div className="nearby-stays-heading-row">
          <h2 id="nearby-stays-heading">More stays nearby</h2>
          <div className="nearby-carousel-controls">
            <span>{nearbyPage + 1} / {allNearbyStays.length}</span>
            <button
              type="button"
              onClick={() => setNearbyPage((prev) => Math.max(0, prev - 1))}
              disabled={nearbyPage === 0}
              aria-label="Previous stays page"
              title="Previous stays"
            >
              <ChevronLeft size={16} strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={() => setNearbyPage((prev) => Math.min(allNearbyStays.length - 1, prev + 1))}
              disabled={nearbyPage === allNearbyStays.length - 1}
              aria-label="Next stays page"
              title="Next stays"
            >
              <ChevronRight size={16} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        <div className="nearby-carousel-viewport">
          <div
            className="nearby-carousel-track"
            style={{ transform: `translateX(-${nearbyPage * 100}%)` }}
          >
            {allNearbyStays.map((pageBatch, pageIdx) => (
              <div key={pageIdx} className="nearby-stays-grid">
                {pageBatch.map((stay) => {
                  const isSaved = !!savedStays[stay.id];
                  return (
                    <article
                      className="nearby-stay-card"
                      key={stay.id}
                      onClick={() => setSelectedNearbyStay(stay)}
                      title={`Click to view ${stay.title}`}
                    >
                      <div className="nearby-stay-art">
                        <Image className="nearby-stay-image" src={stay.image} alt={stay.imageAlt} fill unoptimized quality={100} priority sizes="(max-width: 1200px) 33vw, 600px" />
                        <button
                          type="button"
                          aria-label={`Save ${stay.title} to wishlist`}
                          className={`nearby-save-button${isSaved ? " is-saved" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSaveStay(stay);
                          }}
                          title={isSaved ? "Saved to wishlist" : "Save to wishlist"}
                        >
                          {isSaved ? "♥" : "♡"}
                        </button>
                      </div>
                      <h3>{stay.title}</h3>
                      <p>{stay.price} <span aria-hidden="true">★</span> {stay.rating}</p>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PORTALS & MODALS --- */}

      {/* A. MESSAGE HOST OVERLAY MODAL */}
      {mounted && messageModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setMessageModalOpen(false)}>
          <div className="message-host-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "16px", paddingBottom: "14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Image
                  src={listingMedia.hostAvatar}
                  alt="Mirashya Homes"
                  width={46}
                  height={46}
                  style={{ borderRadius: "50%", objectFit: "cover" }}
                />
                <div>
                  <h2 style={{ fontSize: "18px", margin: 0, fontWeight: 700 }}>Contact Mirashya Homes</h2>
                  <span style={{ fontSize: "12px", color: "#717171" }}>Typically responds within an hour</span>
                </div>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setMessageModalOpen(false)}
                aria-label="Close message modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSendMessage}>
              <div className="quick-questions-label">Need quick help? Tap a question to add:</div>
              <div className="quick-questions-strip">
                {quickQuestions.map((q) => (
                  <button
                    type="button"
                    key={q}
                    className="quick-question-chip"
                    onClick={() => handleAddQuickQuestion(q)}
                  >
                    + {q}
                  </button>
                ))}
              </div>

              <div style={{ margin: "14px 0 6px", fontSize: "13px", fontWeight: 600, color: "#222" }}>
                Your message to host:
              </div>
              <textarea
                className="message-textarea"
                value={hostMessageText}
                onChange={(e) => setHostMessageText(e.target.value)}
                placeholder="Write a message to Mirashya Homes..."
                rows={4}
                required
              />

              <div style={{ display: "flex", gap: "16px", alignItems: "center", margin: "16px 0 20px" }}>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "#222" }}>Preferred channel:</span>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", cursor: "pointer" }}>
                  <input
                    type="radio"
                    name="channel"
                    checked={contactMethod === "airbnb"}
                    onChange={() => setContactMethod("airbnb")}
                  />
                  Airbnb Messaging
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", cursor: "pointer" }}>
                  <input
                    type="radio"
                    name="channel"
                    checked={contactMethod === "whatsapp"}
                    onChange={() => setContactMethod("whatsapp")}
                  />
                  WhatsApp
                </label>
              </div>

              <div className="modal-footer-row" style={{ marginTop: "16px" }}>
                <button className="airbnb-btn-primary full-width" type="submit">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* B. LOCATION POI SEARCH MODAL */}
      {mounted && searchModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setSearchModalOpen(false)}>
          <div className="map-search-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "16px", paddingBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <MapPin size={22} color="#ff385c" />
                <h2 style={{ fontSize: "19px", margin: 0, fontWeight: 700 }}>Search Nearby Places in Candolim</h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSearchModalOpen(false)}
                aria-label="Close location search modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Search Input Field */}
            <div className="search-poi-input-row">
              <Search size={18} className="search-poi-icon" />
              <input
                className="search-poi-input"
                type="text"
                value={poiSearchQuery}
                onChange={(e) => setPoiSearchQuery(e.target.value)}
                placeholder="Search beaches, cafes, supermarkets, landmarks..."
                autoFocus
              />
            </div>

            {/* Category Filter Pills */}
            <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "8px" }}>
              {["All", "Beaches", "Dining", "Shopping", "Attractions"].map((cat) => (
                <button
                  type="button"
                  key={cat}
                  className={`quick-date-btn${selectedPoiCategory === cat ? " active" : ""}`}
                  onClick={() => setSelectedPoiCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* POI Result List */}
            <div className="poi-list-container">
              {filteredPois.length > 0 ? (
                filteredPois.map((poi) => (
                  <div
                    key={poi.id}
                    className="poi-item-card"
                    onClick={() => {
                      setActivePoi(poi);
                      setZoomLevel(1.5);
                      setSearchModalOpen(false);
                    }}
                    title={`Highlight ${poi.name} on map`}
                  >
                    <div className="poi-item-info">
                      <strong>{poi.name}</strong>
                      <span>{poi.note}</span>
                    </div>
                    <span className="poi-distance-badge">{poi.distance}</span>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: "center", padding: "24px 0", color: "#717171", fontSize: "14px" }}>
                  No places found matching &quot;{poiSearchQuery}&quot;
                </p>
              )}
            </div>

            <div style={{ marginTop: "16px", textAlign: "right" }}>
              <button
                type="button"
                className="clear-dates-btn"
                onClick={() => {
                  setActivePoi(null);
                  setSearchModalOpen(false);
                }}
              >
                Clear map selection
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* C. CUSTOM AIRBNB TOP-RIGHT SWEET ALERT TOAST */}
      {mounted && messageAlert?.open && createPortal(
        <div className="airbnb-top-right-toast-container">
          <div className="airbnb-top-right-toast" onClick={(e) => e.stopPropagation()}>
            <div className="toast-icon-wrapper" style={{ background: messageAlert.title.includes("Wishlist") ? (messageAlert.title.includes("❤️") ? "#fff0f3" : "#f8f8f8") : "#e6f4ea" }}>
              {messageAlert.title.includes("Wishlist") ? (
                <Heart size={22} color={messageAlert.title.includes("❤️") ? "#ff385c" : "#717171"} fill={messageAlert.title.includes("❤️") ? "#ff385c" : "none"} />
              ) : (
                <CheckCircle2 size={22} color="#137333" strokeWidth={2} />
              )}
            </div>
            <div className="toast-body-content">
              <h4>{messageAlert.title}</h4>
              <p>{messageAlert.message}</p>
            </div>
            <button
              type="button"
              className="toast-close-btn"
              onClick={() => setMessageAlert(null)}
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
            <div className="toast-progress-bar" />
          </div>
        </div>,
        document.body
      )}

      {/* D. CANCELLATION POLICY MODAL */}
      {mounted && cancellationModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setCancellationModalOpen(false)}>
          <div className="things-to-know-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "20px", paddingBottom: "14px" }}>
              <h2 style={{ fontSize: "20px", margin: 0, fontWeight: 720 }}>Cancellation policy</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setCancellationModalOpen(false)}
                aria-label="Close cancellation policy modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="things-modal-body">
              <p style={{ fontSize: "14px", color: "#717171", margin: "0 0 20px" }}>
                Before you book, make sure you&apos;re comfortable with this host&apos;s cancellation policy.
              </p>

              <div className="cancellation-timeline-card">
                <div className="cancellation-timeline-step">
                  <div className="step-badge">Full refund</div>
                  <div className="step-details">
                    <strong>Before 17 October (2:00 PM)</strong>
                    <p>Cancel up to 24 hours before check-in and get a full refund of nightly rates.</p>
                  </div>
                </div>

                <div className="cancellation-timeline-step">
                  <div className="step-badge partial">Partial refund</div>
                  <div className="step-details">
                    <strong>17 Oct – 18 Oct (2:00 PM)</strong>
                    <p>Cancel within 24 hours of check-in and get a 50% refund minus the first night fee.</p>
                  </div>
                </div>

                <div className="cancellation-timeline-step">
                  <div className="step-badge none">No refund</div>
                  <div className="step-details">
                    <strong>After check-in on 18 October</strong>
                    <p>Non-refundable. Remaining nights are non-refundable if canceled after check-in.</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid #ebebeb" }}>
                <h3 style={{ fontSize: "15px", fontWeight: 700, margin: "0 0 8px", color: "#222" }}>Cleaning fee refund</h3>
                <p style={{ fontSize: "14px", color: "#555", margin: 0, lineHeight: 1.5 }}>
                  The cleaning fee is always fully refunded if you cancel before checking in.
                </p>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* E. HOUSE RULES MODAL */}
      {mounted && houseRulesModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setHouseRulesModalOpen(false)}>
          <div className="things-to-know-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "20px", paddingBottom: "14px" }}>
              <h2 style={{ fontSize: "20px", margin: 0, fontWeight: 720 }}>House rules</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setHouseRulesModalOpen(false)}
                aria-label="Close house rules modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="things-modal-body">
              <p style={{ fontSize: "14px", color: "#717171", margin: "0 0 20px" }}>
                You&apos;ll be staying in someone&apos;s home, so please treat it with care and respect.
              </p>

              <div className="rules-section-block">
                <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 12px", color: "#222" }}>Checking in and out</h3>
                <ul className="house-rules-list">
                  <li>Check-in after 2:00 PM</li>
                  <li>Checkout before 11:00 AM</li>
                  <li>Self check-in with building keypad &amp; host assistance</li>
                </ul>
              </div>

              <div className="rules-section-block" style={{ marginTop: "20px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 12px", color: "#222" }}>During your stay</h3>
                <ul className="house-rules-list">
                  <li>{property.guests} guests maximum</li>
                  <li>No smoking inside apartment (Balcony allowed with ashtray)</li>
                  <li>No wild parties or loud events</li>
                  <li>Quiet hours: 10:00 PM to 8:00 AM</li>
                  <li>Pets are not allowed on property premises</li>
                </ul>
              </div>

              <div className="rules-section-block" style={{ marginTop: "20px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 12px", color: "#222" }}>Before you leave</h3>
                <ul className="house-rules-list">
                  <li>Turn off air conditioners and water heaters</li>
                  <li>Throw trash into complex outdoor bins</li>
                  <li>Lock entrance door and return key</li>
                </ul>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* F. SAFETY & PROPERTY MODAL */}
      {mounted && safetyModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setSafetyModalOpen(false)}>
          <div className="things-to-know-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "20px", paddingBottom: "14px" }}>
              <h2 style={{ fontSize: "20px", margin: 0, fontWeight: 720 }}>Safety &amp; property</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSafetyModalOpen(false)}
                aria-label="Close safety modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="things-modal-body">
              <p style={{ fontSize: "14px", color: "#717171", margin: "0 0 20px" }}>
                Avoid surprises by reviewing these safety features and details for this property.
              </p>

              <div className="rules-section-block">
                <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 12px", color: "#222" }}>Safety devices</h3>
                <ul className="house-rules-list">
                  <li>
                    <strong>Exterior security cameras on property</strong>
                    <span style={{ display: "block", fontSize: "13px", color: "#717171", marginTop: "2px" }}>
                      Cameras located at entry gate and driveway. No cameras indoors or on private balconies.
                    </span>
                  </li>
                  <li style={{ marginTop: "12px" }}>
                    <strong>Carbon monoxide alarm not reported</strong>
                    <span style={{ display: "block", fontSize: "13px", color: "#717171", marginTop: "2px" }}>
                      Host notes: Property is 100% electric with no gas appliances or fuel sources.
                    </span>
                  </li>
                  <li style={{ marginTop: "12px" }}>
                    <strong>Smoke alarm not reported</strong>
                    <span style={{ display: "block", fontSize: "13px", color: "#717171", marginTop: "2px" }}>
                      Fire extinguisher available in main corridor and kitchen area.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rules-section-block" style={{ marginTop: "20px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 12px", color: "#222" }}>Property info</h3>
                <ul className="house-rules-list">
                  <li>Gated community with 24/7 security guard post</li>
                  <li>Shared swimming pool (depth 4.5 ft; children require adult supervision)</li>
                  <li>First aid kit located in kitchen cabinet</li>
                </ul>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* G. NEARBY STAY DETAIL MODAL */}
      {mounted && selectedNearbyStay && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setSelectedNearbyStay(null)}>
          <div className="things-to-know-modal-card" style={{ width: "min(100% - 32px, 560px)" }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "16px", paddingBottom: "12px" }}>
              <h2 style={{ fontSize: "18px", margin: 0, fontWeight: 700 }}>Stay Preview</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedNearbyStay(null)}
                aria-label="Close stay preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="things-modal-body">
              <div style={{ position: "relative", width: "100%", height: "230px", borderRadius: "16px", overflow: "hidden", marginBottom: "16px" }}>
                <Image
                  src={selectedNearbyStay.image}
                  alt={selectedNearbyStay.imageAlt}
                  fill
                  style={{ objectFit: "cover" }}
                />
                <span className="map-zoom-badge" style={{ top: "12px", right: "12px" }}>
                  ★ {selectedNearbyStay.rating}
                </span>
              </div>

              <h3 style={{ fontSize: "20px", fontWeight: 720, margin: "0 0 4px", color: "#222" }}>
                {selectedNearbyStay.title}
              </h3>
              <p style={{ fontSize: "14px", color: "#717171", margin: "0 0 14px" }}>
                Candolim, Goa · 5 mins to beach
              </p>

              <div style={{ display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "16px" }}>
                <strong style={{ fontSize: "22px", fontWeight: 720, color: "#222" }}>{selectedNearbyStay.price}</strong>
                <span style={{ fontSize: "14px", color: "#717171" }}>/ night (incl. taxes)</span>
              </div>

              <div className="rules-section-block" style={{ marginBottom: "20px" }}>
                <h4 style={{ fontSize: "15px", fontWeight: 600, margin: "0 0 8px", color: "#222" }}>Property Highlights</h4>
                <ul className="house-rules-list">
                  <li>Entire apartment with private plunge pool / jacuzzi access</li>
                  <li>Self check-in with digital keypad entry</li>
                  <li>High-speed fiber Wi-Fi &amp; backup power generator</li>
                  <li>Free reserved parking space inside gated premises</li>
                </ul>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "24px" }}>
                <button
                  type="button"
                  className="airbnb-btn-primary"
                  style={{ borderRadius: "12px", minHeight: "46px" }}
                  onClick={() => {
                    const stay = selectedNearbyStay;
                    const confCode = `HM-GOA-${Math.floor(1000 + Math.random() * 9000)}`;
                    saveTrip({
                      id: `trip-${Date.now()}`,
                      title: stay.title,
                      location: "Candolim, Goa, India",
                      checkIn: "18 Oct 2026",
                      checkOut: "22 Oct 2026",
                      nights: 4,
                      guests: "2 guests",
                      totalPrice: stay.price,
                      status: "Confirmed",
                      image: stay.image,
                      host: "Mirashya Homes",
                      confirmationCode: confCode,
                      bookedAt: "Just now",
                    });
                    setSelectedNearbyStay(null);
                    setMessageAlert({
                      open: true,
                      title: "Reservation Saved to My Trips! 🎉",
                      message: `Your reservation for "${stay.title}" has been confirmed and saved to "My Trips & Reservations".`,
                    });
                  }}
                >
                  Reserve Stay
                </button>

                <button
                  type="button"
                  className="outline-button"
                  style={{ borderRadius: "12px", minHeight: "46px", border: "1px solid #222", fontWeight: 600, cursor: "pointer" }}
                  onClick={() => {
                    setSelectedNearbyStay(null);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  View Main Page
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
