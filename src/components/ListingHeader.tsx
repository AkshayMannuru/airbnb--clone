"use client";

import { useState } from "react";
import { Heart, MapPin, Share2, Star, Check } from "lucide-react";
import type { Property } from "@/types/property";

interface ListingHeaderProps {
  property: Property;
}

export default function ListingHeader({ property }: ListingHeaderProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="listing-heading" aria-labelledby="listing-title">
      <div className="listing-title-row">
        <h1 id="listing-title">{property.title}</h1>
        <div className="listing-actions">
          <button className="text-action" type="button" onClick={handleShare} aria-label="Share this listing">
            {copied ? <Check size={16} color="#008a05" aria-hidden="true" /> : <Share2 size={16} aria-hidden="true" />}
            <span>{copied ? "Copied!" : "Share"}</span>
          </button>
          <button
            className={`text-action${isSaved ? " is-saved" : ""}`}
            type="button"
            onClick={() => setIsSaved(!isSaved)}
            aria-label="Save this listing"
          >
            <Heart size={17} fill={isSaved ? "#ff385c" : "none"} color={isSaved ? "#ff385c" : "currentColor"} aria-hidden="true" />
            <span>{isSaved ? "Saved" : "Save"}</span>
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