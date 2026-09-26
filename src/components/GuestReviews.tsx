import { BadgeCheck, KeyRound, Map, MessageSquare, SprayCan, Star, Tag } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ratingCategories: { label: string; value: string; icon: LucideIcon }[] = [
  { label: "Cleanliness", value: "5.0", icon: SprayCan },
  { label: "Accuracy", value: "5.0", icon: BadgeCheck },
  { label: "Check-in", value: "5.0", icon: KeyRound },
  { label: "Communication", value: "5.0", icon: MessageSquare },
  { label: "Location", value: "4.8", icon: Map },
  { label: "Value", value: "4.8", icon: Tag },
];

const reviewTags = [
  ["🛏️", "Comfort", "6"],
  ["✅", "Accuracy", "5"],
  ["🛁", "Hot tub", "5"],
  ["🧹", "Condition", "4"],
  ["🎁", "Hospitality", "8"],
  ["🧴", "Cleanliness", "4"],
  ["🧺", "Amenities", "2"],
  ["🖼️", "Interior", "2"],
];

const reviews = [
  {
    name: "Amit",
    tenure: "2 months on Airbnb",
    date: "1 week ago",
    text: "Very helpful and responsive team. Safe and peaceful stay, loved everything about the property.",
    tone: "sand",
  },
  {
    name: "Aheesh",
    tenure: "3 years on Airbnb",
    date: "2 weeks ago",
    text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    tone: "photo",
  },
  {
    name: "Samiksha",
    tenure: "8 months on Airbnb",
    date: "May 2026",
    text: "the host nitish was really great help",
    tone: "rose",
  },
  {
    name: "Vedant",
    tenure: "4 years on Airbnb",
    date: "May 2026",
    text: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine...",
    tone: "lavender",
  },
  {
    name: "Vaibhav S",
    tenure: "3 years on Airbnb",
    date: "May 2026",
    text: "Great great experience living out there, can't expect more, will always look for it in the future and will recommend my friends too.",
    tone: "portrait",
  },
  {
    name: "Mohd",
    tenure: "5 years on Airbnb",
    date: "May 2026",
    text: "Great place. Exactly as described in the listing.",
    tone: "dark",
  },
];

export default function GuestReviews() {
  return (
    <section className="detail-section guest-reviews-section" id="reviews" aria-labelledby="guest-reviews-heading">
      <div className="review-award">
        <div className="review-award-score">
          <span className="review-laurel review-laurel-left" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
          <strong>4.95</strong>
          <span className="review-laurel review-laurel-right" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
        </div>
        <h2 id="guest-reviews-heading">Guest favourite</h2>
        <p>This home is a guest favourite based on ratings, reviews and<br /> reliability</p>
        <a href="#review-list">How reviews work</a>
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
        {ratingCategories.map(({ label, value, icon: Icon }) => (
          <div className="rating-category" key={label}>
            <h3>{label}</h3>
            <strong>{value}</strong>
            <Icon size={26} strokeWidth={1.65} aria-hidden="true" />
          </div>
        ))}
      </div>

      <div className="review-tag-strip" aria-label="Common review topics">
        {reviewTags.map(([emoji, label, count]) => (
          <span className="review-tag" key={label}>
            <span aria-hidden="true">{emoji}</span>{label}<span className="review-tag-count">{count}</span>
          </span>
        ))}
      </div>

      <div className="review-grid" id="review-list">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <header className="review-author">
              <span className={`review-avatar avatar-${review.tone}`} aria-hidden="true">{review.name.charAt(0)}</span>
              <span><strong>{review.name}</strong><small>{review.tenure}</small></span>
            </header>
            <p className="review-meta"><span aria-label="5 stars">★★★★★</span><span aria-hidden="true">·</span>{review.date}</p>
            <p className="review-text">{review.text}</p>
            {review.text.endsWith("...") && <button className="review-show-more" type="button">Show more</button>}
          </article>
        ))}
      </div>
      <button className="outline-button all-reviews-button" type="button">
        <Star size={15} fill="currentColor" aria-hidden="true" /> Show all 19 reviews
      </button>
    </section>
  );
}
