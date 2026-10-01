"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Heart, MapPin, Share2, Star, Check, X, Copy, Mail, MessageCircle, Send, Globe } from "lucide-react";
import type { Property } from "@/types/property";
import { toggleWishlistItem, isItemInWishlist } from "@/utils/userStore";

interface ListingHeaderProps {
  property: Property;
}

export default function ListingHeader({ property }: ListingHeaderProps) {
  const [mounted, setMounted] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toastAlert, setToastAlert] = useState<{
    open: boolean;
    title: string;
    message: string;
    icon?: "heart" | "copy" | "share";
    isSaved?: boolean;
  } | null>(null);

  useEffect(() => {
    setMounted(true);
    setIsSaved(isItemInWishlist("stay-main", property.title));

    function handleWishlistUpdated() {
      setIsSaved(isItemInWishlist("stay-main", property.title));
    }
    window.addEventListener("airbnb:wishlist-updated", handleWishlistUpdated);
    return () => window.removeEventListener("airbnb:wishlist-updated", handleWishlistUpdated);
  }, [property.title]);

  // Lock body scroll when Share Modal is open
  useEffect(() => {
    if (shareModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [shareModalOpen]);

  // Auto-dismiss top-right toast after 4 seconds
  useEffect(() => {
    if (toastAlert?.open) {
      const timer = setTimeout(() => {
        setToastAlert(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastAlert]);

  // Listen to Escape key to close modals
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setShareModalOpen(false);
        setToastAlert(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleToggleSave = () => {
    const nextState = toggleWishlistItem({
      id: "stay-main",
      title: property.title,
      location: property.location,
      price: "₹5,699 / night",
      rating: `${property.rating} ★`,
      image: property.images[0]?.src || "/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg",
    });
    setIsSaved(nextState);

    setToastAlert({
      open: true,
      icon: "heart",
      isSaved: nextState,
      title: nextState ? "Saved to Wishlist! ❤️" : "Removed from Wishlist 💔",
      message: nextState
        ? `Added "${property.title}" to your saved wishlists. Access your saved stays anytime from "Wishlists" in the menu.`
        : `Removed "${property.title}" from your saved wishlists.`,
    });
  };

  const currentUrl = typeof window !== "undefined" ? window.location.href : "https://airbnb.com/rooms/condo-candolim-goa";

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(currentUrl);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = currentUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);

      setToastAlert({
        open: true,
        icon: "copy",
        title: "Link Copied to Clipboard! 📋",
        message: `Direct link for "${property.title}" has been copied. You can now paste and share it anywhere.`,
      });
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShareOption = (channel: string) => {
    const text = `Check out this stay on Airbnb: ${property.title}`;
    let shareUrl = "";

    switch (channel) {
      case "whatsapp":
        shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text + "\n" + currentUrl)}`;
        break;
      case "email":
        shareUrl = `mailto:?subject=${encodeURIComponent(property.title)}&body=${encodeURIComponent(text + "\n\n" + currentUrl)}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(currentUrl)}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
        break;
      case "sms":
        shareUrl = `sms:?body=${encodeURIComponent(text + " " + currentUrl)}`;
        break;
      default:
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
      setToastAlert({
        open: true,
        icon: "share",
        title: `Sharing via ${channel.charAt(0).toUpperCase() + channel.slice(1)} 🚀`,
        message: `Redirecting to share "${property.title}".`,
      });
    }
  };

  return (
    <section className="listing-heading" id="photos" aria-labelledby="listing-title">
      <div className="listing-title-row">
        <h1 id="listing-title">{property.title}</h1>
        <div className="listing-actions">
          <button className="text-action" type="button" onClick={() => setShareModalOpen(true)} aria-label="Share this listing">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              width={16}
              height={16}
              aria-hidden="true"
            >
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
            <span>Share</span>
          </button>
          <button
            className={`text-action${isSaved ? " is-saved" : ""}`}
            type="button"
            onClick={handleToggleSave}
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

      {/* --- SHARE MODAL DIALOG --- */}
      {mounted && shareModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setShareModalOpen(false)}>
          <div className="airbnb-modal-card share-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setShareModalOpen(false)}
                aria-label="Close share modal"
              >
                <X size={20} />
              </button>
              <h2>Share this place</h2>
            </div>

            {/* LISTING PREVIEW CARD */}
            <div className="share-preview-card">
              <div className="share-preview-thumb">
                <Image
                  src={property.images[0]?.src || "/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg"}
                  alt={property.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="share-preview-info">
                <h4>{property.title}</h4>
                <p>📍 {property.location} · ★ {property.rating} ({property.reviews} reviews)</p>
              </div>
            </div>

            {/* SHARE OPTIONS GRID */}
            <div className="share-options-grid">
              <button type="button" className="share-option-btn" onClick={handleCopyLink}>
                <div className="share-option-icon" style={{ background: copied ? "#e6f4ea" : "#f4f4f4" }}>
                  {copied ? <Check size={18} color="#137333" /> : <Copy size={18} />}
                </div>
                <span>{copied ? "Link Copied!" : "Copy Link"}</span>
              </button>

              <button type="button" className="share-option-btn" onClick={() => handleShareOption("whatsapp")}>
                <div className="share-option-icon" style={{ background: "#e6f4ea" }}>
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="#25D366" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.461c-1.826 0-3.621-.49-5.188-1.416l-.372-.222-3.857 1.011 1.029-3.76-.243-.387a9.845 9.845 0 0 1-1.516-5.26c0-5.441 4.428-9.869 9.871-9.869 2.634 0 5.11 1.026 6.972 2.89 1.862 1.863 2.887 4.34 2.886 6.976 0 5.442-4.429 9.87-9.872 9.87m8.413-18.283A11.777 11.777 0 0 0 12.049 0C5.41 0 .013 5.396.013 12.034a11.97 11.97 0 0 0 1.61 6.002L0 24l6.128-1.607a11.92 11.92 0 0 0 5.917 1.558h.005c6.637 0 12.034-5.397 12.035-12.035 0-3.217-1.253-6.241-3.527-8.514"/>
                  </svg>
                </div>
                <span>WhatsApp</span>
              </button>

              <button type="button" className="share-option-btn" onClick={() => handleShareOption("email")}>
                <div className="share-option-icon" style={{ background: "#e8f4fd" }}>
                  <Mail size={18} color="#1769aa" />
                </div>
                <span>Email</span>
              </button>

              <button type="button" className="share-option-btn" onClick={() => handleShareOption("messages")}>
                <div className="share-option-icon" style={{ background: "#fff0f3" }}>
                  <Send size={18} color="#ff385c" />
                </div>
                <span>Messages</span>
              </button>

              <button type="button" className="share-option-btn" onClick={() => handleShareOption("twitter")}>
                <div className="share-option-icon" style={{ background: "#f0f4f8" }}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="#111">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
                <span>Twitter / X</span>
              </button>

              <button type="button" className="share-option-btn" onClick={() => handleShareOption("facebook")}>
                <div className="share-option-icon" style={{ background: "#edf2fa" }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="#1877f2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
                <span>Facebook</span>
              </button>
            </div>

            {/* DIRECT URL COPY FIELD */}
            <div className="share-url-container">
              <label>Direct link</label>
              <div className="share-url-row">
                <input type="text" readOnly value={currentUrl} className="share-url-input" />
                <button type="button" className="airbnb-btn-primary" style={{ minHeight: "48px", borderRadius: "10px", fontSize: "14px", padding: "0 18px" }} onClick={handleCopyLink}>
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* TOP-RIGHT FLOATING SWEET ALERT TOAST */}
      {mounted && toastAlert?.open && createPortal(
        <div className="airbnb-top-right-toast-container">
          <div className="airbnb-top-right-toast" onClick={(e) => e.stopPropagation()}>
            <div
              className="toast-icon-wrapper"
              style={{
                background: toastAlert.icon === "heart" ? (toastAlert.isSaved ? "#fff0f3" : "#f8f8f8") : "#e6f4ea",
              }}
            >
              {toastAlert.icon === "heart" ? (
                <Heart
                  size={22}
                  color={toastAlert.isSaved ? "#ff385c" : "#717171"}
                  fill={toastAlert.isSaved ? "#ff385c" : "none"}
                  strokeWidth={2}
                />
              ) : toastAlert.icon === "copy" ? (
                <Check size={22} color="#137333" strokeWidth={2} />
              ) : (
                <Share2 size={22} color="#137333" strokeWidth={2} />
              )}
            </div>
            <div className="toast-body-content">
              <h4>{toastAlert.title}</h4>
              <p>{toastAlert.message}</p>
            </div>
            <button
              type="button"
              className="toast-close-btn"
              onClick={() => setToastAlert(null)}
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
            <div className="toast-progress-bar" />
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}