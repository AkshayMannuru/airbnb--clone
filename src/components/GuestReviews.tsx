import Image from "next/image";
import { KeyRound, MessageSquare, Star, Tag } from "lucide-react";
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

const reviews = [
  {
    name: "Amit",
    tenure: "2 months on Airbnb",
    date: "1 week ago",
    text: "Very helpful and responsive team. Safe and peaceful stay, loved everything about the property.",
  },
  {
    name: "Aheesh",
    tenure: "3 years on Airbnb",
    date: "2 weeks ago",
    text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
  },
  {
    name: "Samiksha",
    tenure: "8 months on Airbnb",
    date: "May 2026",
    text: "the host nitish was really great help",
  },
  {
    name: "Vedant",
    tenure: "4 years on Airbnb",
    date: "May 2026",
    text: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine...",
  },
  {
    name: "Vaibhav S",
    tenure: "3 years on Airbnb",
    date: "May 2026",
    text: "Great great experience living out there, can't expect more, will always look for it in the future and will recommend my friends too.",
  },
  {
    name: "Mohd",
    tenure: "5 years on Airbnb",
    date: "May 2026",
    text: "Great place. Exactly as described in the listing.",
  },
];

export default function GuestReviews() {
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
          <span className="review-tag" key={label}>
            <Image src={image} alt="" width={24} height={24} aria-hidden="true" />{label}<span className="review-tag-count">{count}</span>
          </span>
        ))}
      </div>

      <div className="review-grid" id="review-list">
        {reviews.map((review, index) => (
          <article className="review-card" key={review.name}>
            <header className="review-author">
              <Image className="review-avatar" src={listingMedia.reviewAvatars[index % listingMedia.reviewAvatars.length]} alt={`${review.name}`} width={37} height={37} />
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
