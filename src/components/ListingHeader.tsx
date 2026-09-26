import { Heart, MapPin, Share2, Star } from "lucide-react";
import type { Property } from "@/types/property";

interface ListingHeaderProps {
  property: Property;
}

export default function ListingHeader({ property }: ListingHeaderProps) {
  return (
    <section className="listing-heading" aria-labelledby="listing-title">
      <div className="listing-title-row">
        <h1 id="listing-title">{property.title}</h1>
        <div className="listing-actions">
          <button className="text-action" type="button" aria-label="Share this listing">
            <Share2 size={16} aria-hidden="true" /><span>Share</span>
          </button>
          <button className="text-action" type="button" aria-label="Save this listing">
            <Heart size={17} aria-hidden="true" /><span>Save</span>
          </button>
        </div>
      </div>
      <div className="listing-meta-row">
        <div className="listing-meta">
          <span className="meta-location"><MapPin size={15} aria-hidden="true" />{property.location}</span>
          <span className="meta-dot" aria-hidden="true">·</span>
          <a className="rating-link" href="#reviews" aria-label={`Rated ${property.rating} out of 5, see ${property.reviews} reviews`}>
            <Star size={15} fill="currentColor" aria-hidden="true" />
            <strong>{property.rating}</strong>
            <span className="underlined-meta">({property.reviews} reviews)</span>
          </a>
        </div>
      </div>
    </section>
  );
}