"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, useEffect, type KeyboardEvent, type UIEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, Heart, Share, X, Copy, Mail, MessageCircle, Send, Globe, Check } from "lucide-react";
import { propertyPhotoCategories } from "@/data/property";
import type { PropertyImage } from "@/types/property";
import { toggleWishlistItem, isItemInWishlist } from "@/utils/userStore";

interface PhotoTourProps {
  images: PropertyImage[];
  isOpen: boolean;
  isCovered: boolean;
  initialPhotoIndex: number;
  onClose: () => void;
  onPhotoClick: (index: number, trigger: HTMLButtonElement) => void;
}

export default function PhotoTour({ images, isOpen, isCovered, initialPhotoIndex, onClose, onPhotoClick }: PhotoTourProps) {
  const photoRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const categoryRefs = useRef<Record<string, HTMLElement | null>>({});
  const pendingCategoryRef = useRef<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const photoGroups = propertyPhotoCategories
    .map(({ name, subtitle, icon }) => ({ category: name, subtitle, icon, photos: images.filter((image) => image.category === name) }))
    .filter(({ photos }) => photos.length > 0);

  const [activeCategory, setActiveCategory] = useState(images[initialPhotoIndex]?.category ?? photoGroups[0]?.category ?? "");
  const [isSticky, setIsSticky] = useState(false);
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

  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsSaved(isItemInWishlist("stay-main", "Romantic Jacuzzi 1BHK Condominium | Mirashya UG10"));

    function handleWishlistUpdated() {
      setIsSaved(isItemInWishlist("stay-main", "Romantic Jacuzzi 1BHK Condominium | Mirashya UG10"));
    }
    window.addEventListener("airbnb:wishlist-updated", handleWishlistUpdated);
    return () => window.removeEventListener("airbnb:wishlist-updated", handleWishlistUpdated);
  }, []);

  // Auto-dismiss top-right toast after 4 seconds
  useEffect(() => {
    if (toastAlert?.open) {
      const timer = setTimeout(() => {
        setToastAlert(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastAlert]);

  useLayoutEffect(() => {
    if (!isOpen) return;
    if (overlayRef.current) {
      overlayRef.current.scrollTop = 0;
    }
    if (initialPhotoIndex > 0) {
      photoRefs.current[initialPhotoIndex]?.scrollIntoView({ behavior: "instant", block: "start" });
    } else {
      setActiveCategory(photoGroups[0]?.category ?? "");
    }
  }, [initialPhotoIndex, isOpen]);

  useLayoutEffect(() => {
    if (isOpen && !isCovered) closeButtonRef.current?.focus({ preventScroll: true });
  }, [isCovered, isOpen]);

  if (!isOpen) return null;

  const handleToggleSave = () => {
    const nextState = toggleWishlistItem({
      id: "stay-main",
      title: "Romantic Jacuzzi 1BHK Condominium | Mirashya UG10",
      location: "Candolim, Goa, India",
      price: "₹5,699 / night",
      rating: "4.92 ★",
      image: images[0]?.src || "/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg",
    });
    setIsSaved(nextState);

    setToastAlert({
      open: true,
      icon: "heart",
      isSaved: nextState,
      title: nextState ? "Saved to Wishlist! ❤️" : "Removed from Wishlist 💔",
      message: nextState
        ? `Added "Romantic Jacuzzi 1BHK Condominium | Mirashya UG10" to your saved wishlists.`
        : `Removed "Romantic Jacuzzi 1BHK Condominium | Mirashya UG10" from your saved wishlists.`,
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
        message: `Direct link for "Romantic Jacuzzi 1BHK Condominium | Mirashya UG10" has been copied.`,
      });
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShareOption = (channel: string) => {
    const text = `Check out this stay on Airbnb: Romantic Jacuzzi 1BHK Condominium | Mirashya UG10`;
    let shareUrl = "";

    switch (channel) {
      case "whatsapp":
        shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text + "\n" + currentUrl)}`;
        break;
      case "email":
        shareUrl = `mailto:?subject=${encodeURIComponent("Romantic Jacuzzi 1BHK Condominium | Mirashya UG10")}&body=${encodeURIComponent(text + "\n\n" + currentUrl)}`;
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
        message: `Redirecting to share this stay.`,
      });
    }
  };

  const scrollToCategory = (category: string) => {
    const target = categoryRefs.current[category];
    if (!target) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pendingCategoryRef.current = category;
    setActiveCategory(category);
    target.scrollIntoView({ behavior: prefersReducedMotion ? "instant" : "smooth", block: "start" });
  };

  const updateActiveCategory = (event: UIEvent<HTMLDivElement>) => {
    const scroller = event.currentTarget;
    const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
    const past640 = scroller.scrollTop > 640;
    setIsSticky((prev) => (prev === past640 ? prev : past640));

    const pending = pendingCategoryRef.current;
    const pendingSection = pending ? categoryRefs.current[pending] : null;
    if (pending && pendingSection && pendingSection.getBoundingClientRect().top > 175 && !atBottom) return;
    pendingCategoryRef.current = null;
    let nextCategory = atBottom ? photoGroups.at(-1)?.category ?? "" : photoGroups[0]?.category ?? "";
    for (const group of photoGroups) {
      const section = categoryRefs.current[group.category];
      if (!atBottom && section && section.getBoundingClientRect().top <= 175) nextCategory = group.category;
    }
    setActiveCategory((current) => (current === nextCategory ? current : nextCategory));
  };

  const trapFocus = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab") return;
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], [tabindex]:not([tabindex='-1'])");
    const first = focusable.item(0);
    const last = focusable.item(focusable.length - 1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  const renderPhoto = (image: PropertyImage, size: "large" | "small") => (
    <button
      key={image.id}
      ref={(element) => {
        photoRefs.current[image.index] = element;
      }}
      className={`photo-tour-photo photo-tour-photo-${size}`}
      type="button"
      data-photo-index={image.index}
      aria-label={`Open photo ${image.index + 1}: ${image.alt}`}
      onClick={(event) => onPhotoClick(image.index, event.currentTarget)}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        quality={100}
        sizes={size === "large" ? "(max-width: 1024px) 45vw, 458px" : "(max-width: 1024px) 22vw, 223px"}
        loading={image.index === initialPhotoIndex ? "eager" : "lazy"}
      />
    </button>
  );

  const renderCategoryGrid = (categoryName: string, photos: PropertyImage[]) => {
    if (categoryName === "Full kitchen" && photos.length >= 2) {
      const firstGroup = photos.slice(0, 2);
      const remaining = photos.slice(2);
      return (
        <div className="photo-tour-photos-column">
          <div className="photo-tour-small-grid">
            {firstGroup.map((image) => renderPhoto(image, "small"))}
          </div>
          {remaining.length > 0 && (
            remaining.length >= 3 ? (
              <>
                {renderPhoto(remaining[0], "large")}
                <div className="photo-tour-small-grid">
                  {remaining.slice(1, 3).map((img) => renderPhoto(img, "small"))}
                </div>
              </>
            ) : remaining.length === 2 ? (
              <div className="photo-tour-small-grid">
                {remaining.map((img) => renderPhoto(img, "small"))}
              </div>
            ) : (
              renderPhoto(remaining[0], "large")
            )
          )}
        </div>
      );
    }

    if (photos.length >= 3) {
      const firstGroup = photos.slice(0, 3);
      const remaining = photos.slice(3);
      return (
        <div className="photo-tour-photos-column">
          {renderPhoto(firstGroup[0], "large")}
          <div className="photo-tour-small-grid">
            {firstGroup.slice(1).map((image) => renderPhoto(image, "small"))}
          </div>
          {remaining.length > 0 && (
            remaining.length >= 3 ? (
              <>
                {renderPhoto(remaining[0], "large")}
                <div className="photo-tour-small-grid">
                  {remaining.slice(1, 3).map((img) => renderPhoto(img, "small"))}
                </div>
              </>
            ) : remaining.length === 2 ? (
              <div className="photo-tour-small-grid">
                {remaining.map((img) => renderPhoto(img, "small"))}
              </div>
            ) : (
              renderPhoto(remaining[0], "large")
            )
          )}
        </div>
      );
    }

    return (
      <div className="photo-tour-photos-column">
        {photos.map((image) => renderPhoto(image, "large"))}
      </div>
    );
  };

  return (
    <div
      ref={overlayRef}
      className="photo-tour-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-tour-title"
      aria-hidden={isCovered}
      inert={isCovered}
      onKeyDown={trapFocus}
      onScroll={updateActiveCategory}
    >
      <header className="photo-tour-header">
        <div className="photo-tour-header-left">
          <button ref={closeButtonRef} className="photo-tour-header-btn" type="button" onClick={onClose} aria-label="Close photo tour">
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
        </div>
        <h1 id="photo-tour-title" className="photo-tour-header-center">Photo tour</h1>
        <div className="photo-tour-header-right">
          <button
            className="photo-tour-header-btn"
            type="button"
            onClick={() => setShareModalOpen(true)}
            aria-label="Share listing"
            title="Share listing"
          >
            <Share size={18} aria-hidden="true" />
          </button>
          <button
            className={`photo-tour-header-btn${isSaved ? " is-saved" : ""}`}
            type="button"
            onClick={handleToggleSave}
            aria-label="Save listing"
            title="Save listing"
          >
            <Heart
              size={18}
              fill={isSaved ? "#ff385c" : "none"}
              color={isSaved ? "#ff385c" : "currentColor"}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>
      <nav className={`photo-tour-categories${isSticky ? " is-sticky" : ""}`} aria-label="Photo categories">
        {photoGroups.map(({ category, icon }) => (
          <button
            key={category}
            className={`photo-tour-category-card${activeCategory === category ? " is-active" : ""}`}
            type="button"
            aria-current={activeCategory === category ? "location" : undefined}
            onClick={() => scrollToCategory(category)}
          >
            <div className="category-thumb-wrapper">
              <Image src={icon} alt="" fill sizes="110px" className="category-thumb-image" priority />
            </div>
            <span className="category-card-label">{category}</span>
          </button>
        ))}
      </nav>
      <div className="photo-tour-content">
        {photoGroups.map(({ category, subtitle, photos }) => {
          const categoryId = `photo-tour-category-${category.replaceAll(" ", "-").toLowerCase()}`;
          return (
            <section
              key={category}
              id={categoryId}
              ref={(element) => {
                categoryRefs.current[category] = element;
              }}
              className="photo-tour-category"
              aria-labelledby={`${categoryId}-heading`}
            >
              <div className="photo-tour-category-info">
                <h2 id={`${categoryId}-heading`}>{category}</h2>
                {subtitle && <p>{subtitle}</p>}
              </div>
              {renderCategoryGrid(category, photos)}
            </section>
          );
        })}
      </div>

      {/* SHARE MODAL DIALOG INSIDE PHOTO TOUR */}
      {shareModalOpen && createPortal(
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
                  src={images[0]?.src || "/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg"}
                  alt="Romantic Jacuzzi 1BHK Condominium"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="share-preview-info">
                <h4>Romantic Jacuzzi 1BHK Condominium | Mirashya UG10</h4>
                <p>📍 Candolim, Goa, India · ★ 4.92 (19 reviews)</p>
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
      {toastAlert?.open && createPortal(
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
                <Share size={22} color="#137333" strokeWidth={2} />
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
    </div>
  );
}