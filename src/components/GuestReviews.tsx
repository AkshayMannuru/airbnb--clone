"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { KeyRound, MessageSquare, Star, Tag, X, Search, ThumbsUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { listingMedia } from "@/data/property";

const ratingCategories: { label: string; value: string; icon?: LucideIcon; image?: string }[] = [
  { label: "Cleanliness", value: "5.0", image: listingMedia.ratingCategoryImages.Cleanliness },
  { label: "Accuracy", value: "5.0", image: listingMedia.ratingCategoryImages.Accuracy },
  { label: "Check-in", value: "5.0", icon: KeyRound },
  { label: "Communication", value: "5.0", icon: MessageSquare },
  { label: "Location", value: "4.8", image: listingMedia.ratingCategoryImages.Location },
  { label: "Value", value: "4.8", icon: Tag },
];

const defaultAvatar = listingMedia.reviewAvatars[0] || "/assets/images/avatars/rev1.jpeg";

export const allReviewsData = [
  {
    id: "rev-1",
    name: "Amit",
    avatar: listingMedia.reviewAvatars[0] || defaultAvatar,
    tenure: "2 months on Airbnb",
    date: "1 week ago",
    rating: 5,
    text: "Very helpful and responsive team. Safe and peaceful stay, loved everything about the property. The private jacuzzi on the balcony was clean and warm, perfect after a day at Candolim beach.",
    topics: ["Host", "Cleanliness", "Jacuzzi"],
  },
  {
    id: "rev-2",
    name: "Aheesh",
    avatar: listingMedia.reviewAvatars[1] || defaultAvatar,
    tenure: "3 years on Airbnb",
    date: "2 weeks ago",
    rating: 5,
    text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    topics: ["Cleanliness", "Location", "Host"],
  },
  {
    id: "rev-3",
    name: "Samiksha",
    avatar: listingMedia.reviewAvatars[2] || defaultAvatar,
    tenure: "8 months on Airbnb",
    date: "May 2026",
    rating: 5,
    text: "The host Nitish and co-host team were really great help. Quick check-in, smooth communication, and great recommendations for local Goan seafood spots nearby.",
    topics: ["Host", "Check-in"],
  },
  {
    id: "rev-4",
    name: "Vedant",
    avatar: listingMedia.reviewAvatars[3] || defaultAvatar,
    tenure: "4 years on Airbnb",
    date: "May 2026",
    rating: 5,
    text: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine. Highly recommended!",
    topics: ["Cleanliness", "Location"],
  },
  {
    id: "rev-5",
    name: "Vaibhav S",
    avatar: listingMedia.reviewAvatars[4] || defaultAvatar,
    tenure: "3 years on Airbnb",
    date: "May 2026",
    rating: 5,
    text: "Great great experience living out there, can't expect more, will always look for it in the future and will recommend my friends too. Location is top notch, just 5 mins from Candolim main strip.",
    topics: ["Location", "Value"],
  },
  {
    id: "rev-6",
    name: "Mohd",
    avatar: listingMedia.reviewAvatars[0] || defaultAvatar,
    tenure: "5 years on Airbnb",
    date: "May 2026",
    rating: 5,
    text: "Great place. Exactly as described in the listing. Modern amenities, reliable high-speed Wi-Fi for remote work, and super cozy queen bed.",
    topics: ["Wi-Fi", "Accuracy"],
  },
  {
    id: "rev-7",
    name: "Rohan Sharma",
    avatar: listingMedia.reviewAvatars[1] || defaultAvatar,
    tenure: "2 years on Airbnb",
    date: "April 2026",
    rating: 5,
    text: "Outstanding hospitality! The private jacuzzi on the balcony was the highlight of our vacation. Super private, clean water, and lovely ambient lighting at night.",
    topics: ["Jacuzzi", "Host"],
  },
  {
    id: "rev-8",
    name: "Priya Nair",
    avatar: listingMedia.reviewAvatars[2] || defaultAvatar,
    tenure: "5 years on Airbnb",
    date: "April 2026",
    rating: 5,
    text: "Beautiful 1BHK apartment! Extremely clean bathrooms, fully functional kitchen with microwave and fridge. The air conditioning works fast which is essential for Goa weather.",
    topics: ["Cleanliness", "Amenities"],
  },
  {
    id: "rev-9",
    name: "Karan Kapoor",
    avatar: listingMedia.reviewAvatars[3] || defaultAvatar,
    tenure: "1 year on Airbnb",
    date: "March 2026",
    rating: 5,
    text: "Sharath and the co-host team made sure our check-in was completely hassle free even though we arrived late at 11 PM. Great private parking spot for our rental car.",
    topics: ["Check-in", "Host"],
  },
  {
    id: "rev-10",
    name: "Ananya Gupta",
    avatar: listingMedia.reviewAvatars[4] || defaultAvatar,
    tenure: "4 years on Airbnb",
    date: "March 2026",
    rating: 5,
    text: "Loved the interior aesthetics! Soft linens, aesthetic lamps, and great natural lighting during daytime. Walking distance to supermarkets and beach shacks.",
    topics: ["Location", "Accuracy"],
  },
  {
    id: "rev-11",
    name: "Devraj Mehta",
    avatar: listingMedia.reviewAvatars[0] || defaultAvatar,
    tenure: "6 years on Airbnb",
    date: "February 2026",
    rating: 5,
    text: "Stayed here for 4 nights with my spouse. Immaculate cleanliness, peace and privacy. The swimming pool in the compound is also well maintained and quiet.",
    topics: ["Cleanliness", "Pool"],
  },
  {
    id: "rev-12",
    name: "Sneha Mukherjee",
    avatar: listingMedia.reviewAvatars[1] || defaultAvatar,
    tenure: "3 years on Airbnb",
    date: "February 2026",
    rating: 5,
    text: "Everything was top quality! The mattress was super comfortable, and having an in-unit washing machine was a major plus point for our week-long trip.",
    topics: ["Amenities", "Value"],
  },
  {
    id: "rev-13",
    name: "Vikramaditya",
    avatar: listingMedia.reviewAvatars[2] || defaultAvatar,
    tenure: "7 years on Airbnb",
    date: "January 2026",
    rating: 5,
    text: "10/10 stay. Exceptional host response time. Whenever we had any minor question about hot water or pool times, they answered within 5 minutes on WhatsApp.",
    topics: ["Host", "Communication"],
  },
  {
    id: "rev-14",
    name: "Tanya Rastogi",
    avatar: listingMedia.reviewAvatars[3] || defaultAvatar,
    tenure: "2 years on Airbnb",
    date: "January 2026",
    rating: 5,
    text: "Super cute romantic spot! The setup is ideal for couples looking for a peaceful getaway in North Goa while still being close to Baga and Calangute nightlife.",
    topics: ["Location", "Jacuzzi"],
  },
  {
    id: "rev-15",
    name: "Manish Verma",
    avatar: listingMedia.reviewAvatars[4] || defaultAvatar,
    tenure: "4 years on Airbnb",
    date: "December 2025",
    rating: 5,
    text: "Great value for money. High speed fiber internet let me take work Zoom calls without lag. Powerful backup generator so no power cuts affected us.",
    topics: ["Wi-Fi", "Value"],
  },
  {
    id: "rev-16",
    name: "Divya Kulkarni",
    avatar: listingMedia.reviewAvatars[0] || defaultAvatar,
    tenure: "1 year on Airbnb",
    date: "December 2025",
    rating: 5,
    text: "The host provided a detailed guidebook with secret cafe spots around Candolim. Food delivery from Swiggy/Zomato comes right to the apartment door.",
    topics: ["Host", "Location"],
  },
  {
    id: "rev-17",
    name: "Arjun Patel",
    avatar: listingMedia.reviewAvatars[1] || defaultAvatar,
    tenure: "3 years on Airbnb",
    date: "November 2025",
    rating: 5,
    text: "Felt very safe as a solo traveler. Gated society with 24/7 security guard at the gate. Property was sparkling clean upon arrival.",
    topics: ["Safety", "Cleanliness"],
  },
  {
    id: "rev-18",
    name: "Ritika Sengupta",
    avatar: listingMedia.reviewAvatars[2] || defaultAvatar,
    tenure: "5 years on Airbnb",
    date: "November 2025",
    rating: 5,
    text: "The balcony view over the garden is so peaceful in the mornings while having coffee. Will definitely book this exact Airbnb on our next Goa visit!",
    topics: ["Location", "Accuracy"],
  },
  {
    id: "rev-19",
    name: "Siddharth Rao",
    avatar: listingMedia.reviewAvatars[3] || defaultAvatar,
    tenure: "4 years on Airbnb",
    date: "October 2025",
    rating: 5,
    text: "Top-tier hospitality by Mirashya Homes. Flawless check-in keyless entry, fresh linens and towels provided, and very courteous housekeeping staff.",
    topics: ["Host", "Check-in", "Cleanliness"],
  },
];

export default function GuestReviews() {
  const [mounted, setMounted] = useState(false);
  const [allReviewsModalOpen, setAllReviewsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});
  const [helpfulLikes, setHelpfulLikes] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock scroll when modal is open
  useEffect(() => {
    if (allReviewsModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [allReviewsModalOpen]);

  // Handle ESC key to close modal
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setAllReviewsModalOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedReviews((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleHelpful = (id: string) => {
    setHelpfulLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Available topics for filtering
  const topicFilterList = ["All", "Cleanliness", "Host", "Location", "Jacuzzi", "Check-in", "Wi-Fi", "Value"];

  // Filtered reviews calculation
  const filteredReviews = allReviewsData.filter((rev) => {
    const matchesTopic = selectedTopic === "All" || rev.topics.includes(selectedTopic);
    const matchesQuery =
      searchQuery.trim() === "" ||
      rev.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.topics.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTopic && matchesQuery;
  });

  return (
    <section className="detail-section guest-reviews-section" id="reviews" aria-labelledby="guest-reviews-heading">
      <div className="review-award">
        <div className="review-award-score">
          <Image className="review-laurel" src={listingMedia.reviewLaurelLeft} alt="" width={64} height={108} aria-hidden="true" />
          <strong>4.95</strong>
          <Image className="review-laurel" src={listingMedia.reviewLaurelLeft} alt="" width={64} height={108} aria-hidden="true" style={{ transform: "scaleX(-1)" }} />
        </div>
        <h2 id="guest-reviews-heading">Guest favourite</h2>
        <p>This home is a guest favourite based on ratings, reviews and<br /> reliability</p>
        <button
          type="button"
          onClick={() => setAllReviewsModalOpen(true)}
          style={{ border: 0, background: "transparent", fontSize: "14px", textDecoration: "underline", cursor: "pointer", color: "#222" }}
        >
          How reviews work
        </button>
      </div>

      <div className="review-category-grid" aria-label="Guest ratings by category">
        <div className="overall-rating">
          <h3>Overall rating</h3>
          {[5, 4, 3, 2, 1].map((rating, index) => (
            <div className="rating-distribution-row" key={rating}>
              <span>{rating}</span>
              <span className="rating-track"><span style={{ width: index === 0 ? "94%" : index === 1 ? "6%" : "0%" }} /></span>
            </div>
          ))}
        </div>
        {ratingCategories.map(({ label, value, icon: Icon, image }) => (
          <div className="rating-category" key={label}>
            <h3>{label}</h3>
            <strong>{value}</strong>
            {image ? <Image src={image} alt="" width={36} height={36} aria-hidden="true" /> : Icon && <Icon size={26} strokeWidth={1.65} aria-hidden="true" />}
          </div>
        ))}
      </div>

      <div className="review-tag-strip" aria-label="Common review topics">
        {listingMedia.reviewTopics.map(({ image, label, count }) => (
          <span
            className="review-tag"
            key={label}
            style={{ cursor: "pointer" }}
            onClick={() => {
              setSelectedTopic(label);
              setAllReviewsModalOpen(true);
            }}
            title={`View all ${label} reviews`}
          >
            <Image src={image} alt="" width={24} height={24} aria-hidden="true" />{label}<span className="review-tag-count">{count}</span>
          </span>
        ))}
      </div>

      {/* Primary 6 Reviews preview on page */}
      <div className="review-grid" id="review-list">
        {allReviewsData.slice(0, 6).map((review) => {
          const isExpanded = !!expandedReviews[review.id];
          const isLong = review.text.length > 180;
          const textToShow = isLong && !isExpanded ? `${review.text.slice(0, 180)}...` : review.text;

          return (
            <article className="review-card" key={review.id}>
              <header className="review-author">
                <Image className="review-avatar" src={review.avatar || defaultAvatar} alt={`${review.name}`} width={37} height={37} />
                <span><strong>{review.name}</strong><small>{review.tenure}</small></span>
              </header>
              <p className="review-meta"><span aria-label="5 stars">★★★★★</span><span aria-hidden="true">·</span>{review.date}</p>
              <p className="review-text">{textToShow}</p>
              {isLong && (
                <button
                  className="review-show-more"
                  type="button"
                  onClick={() => toggleExpand(review.id)}
                >
                  {isExpanded ? "Show less" : "Show more"}
                </button>
              )}
            </article>
          );
        })}
      </div>

      {/* Button to open Modal displaying all 19 reviews */}
      <button
        className="outline-button all-reviews-button"
        type="button"
        onClick={() => setAllReviewsModalOpen(true)}
      >
        <Star size={15} fill="currentColor" aria-hidden="true" /> Show all 19 reviews
      </button>

      {/* --- ALL 19 REVIEWS FULL-SCREEN OVERLAY MODAL --- */}
      {mounted && allReviewsModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setAllReviewsModalOpen(false)}>
          <div className="all-reviews-modal-card" onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Header */}
            <div className="modal-header-row" style={{ marginBottom: "16px", paddingBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1 }}>
                <Star size={20} fill="#ff385c" color="#ff385c" />
                <h2 style={{ fontSize: "22px", margin: 0, fontWeight: 720 }}>
                  4.95 · 19 reviews
                </h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setAllReviewsModalOpen(false)}
                aria-label="Close reviews modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body: Split layout */}
            <div className="all-reviews-modal-body">
              
              {/* Left Column: Search & Rating Summaries */}
              <div className="all-reviews-left-col">
                
                {/* Search Bar */}
                <div className="search-poi-input-row" style={{ marginBottom: "20px" }}>
                  <Search size={18} className="search-poi-icon" />
                  <input
                    className="search-poi-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search all 19 reviews..."
                  />
                </div>

                {/* Rating Breakdown Grid */}
                <div className="modal-ratings-summary">
                  {ratingCategories.map(({ label, value, icon: Icon, image }) => (
                    <div className="modal-rating-row" key={label}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        {image ? (
                          <Image src={image} alt="" width={18} height={18} />
                        ) : (
                          Icon && <Icon size={18} strokeWidth={1.8} />
                        )}
                        <span style={{ fontSize: "14px", color: "#222" }}>{label}</span>
                      </div>
                      <strong style={{ fontSize: "14px", fontWeight: 700 }}>{value}</strong>
                    </div>
                  ))}
                </div>

                {/* Topic Pills */}
                <div style={{ marginTop: "24px" }}>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#717171", marginBottom: "10px" }}>
                    Filter reviews by topic:
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {topicFilterList.map((topic) => (
                      <button
                        type="button"
                        key={topic}
                        className={`quick-question-chip${selectedTopic === topic ? " active" : ""}`}
                        style={{
                          borderColor: selectedTopic === topic ? "#222" : "#dddddd",
                          background: selectedTopic === topic ? "#222" : "#ffffff",
                          color: selectedTopic === topic ? "#ffffff" : "#222222",
                          fontWeight: selectedTopic === topic ? 600 : 500,
                        }}
                        onClick={() => setSelectedTopic(topic)}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Scrollable 19 Reviews List */}
              <div className="all-reviews-right-col">
                <div className="reviews-scroll-container">
                  {filteredReviews.length > 0 ? (
                    filteredReviews.map((review) => {
                      const isExpanded = !!expandedReviews[review.id];
                      const isLiked = !!helpfulLikes[review.id];
                      const isLong = review.text.length > 180;
                      const textToShow = isLong && !isExpanded ? `${review.text.slice(0, 180)}...` : review.text;

                      return (
                        <article className="modal-review-card" key={review.id}>
                          <header className="review-author" style={{ marginBottom: "8px" }}>
                            <Image className="review-avatar" src={review.avatar || defaultAvatar} alt={review.name || "Guest"} width={44} height={44} />
                            <div>
                              <strong style={{ fontSize: "15px", display: "block", color: "#222" }}>{review.name}</strong>
                              <small style={{ color: "#717171", fontSize: "13px" }}>{review.tenure}</small>
                            </div>
                          </header>

                          <div className="review-meta" style={{ margin: "6px 0 10px" }}>
                            <span aria-label="5 stars" style={{ color: "#222", letterSpacing: "1px" }}>★★★★★</span>
                            <span style={{ color: "#717171" }}>·</span>
                            <span style={{ color: "#717171", fontSize: "13px" }}>{review.date}</span>
                          </div>

                          <p className="review-text" style={{ fontSize: "14px", lineHeight: 1.55, color: "#333", margin: 0 }}>
                            {textToShow}
                          </p>

                          {isLong && (
                            <button
                              className="review-show-more"
                              type="button"
                              onClick={() => toggleExpand(review.id)}
                              style={{ fontWeight: 600, color: "#222", cursor: "pointer" }}
                            >
                              {isExpanded ? "Show less" : "Show more"}
                            </button>
                          )}

                          <div style={{ marginTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div style={{ display: "flex", gap: "6px" }}>
                              {review.topics.map((t) => (
                                <span key={t} className="poi-distance-badge" style={{ fontSize: "11px", padding: "2px 8px" }}>
                                  {t}
                                </span>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleHelpful(review.id)}
                              style={{
                                border: 0,
                                background: "transparent",
                                fontSize: "12px",
                                color: isLiked ? "#ff385c" : "#717171",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "4px",
                                cursor: "pointer",
                                fontWeight: isLiked ? 600 : 400,
                              }}
                            >
                              <ThumbsUp size={13} fill={isLiked ? "#ff385c" : "none"} />
                              {isLiked ? "Helpful (1)" : "Helpful"}
                            </button>
                          </div>
                        </article>
                      );
                    })
                  ) : (
                    <div style={{ textAlign: "center", padding: "48px 16px", color: "#717171" }}>
                      <p style={{ fontSize: "16px", fontWeight: 600, color: "#222", margin: "0 0 6px" }}>
                        No reviews found
                      </p>
                      <p style={{ fontSize: "14px", margin: 0 }}>
                        Try searching for a different word or clearing the topic filter.
                      </p>
                      <button
                        type="button"
                        className="clear-dates-btn"
                        style={{ marginTop: "16px" }}
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedTopic("All");
                        }}
                      >
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>,
        document.body
      )}

    </section>
  );
}

