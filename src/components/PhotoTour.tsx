"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type UIEvent } from "react";
import { ChevronLeft, Heart, Share } from "lucide-react";
import { propertyPhotoCategories } from "@/data/property";
import type { PropertyImage } from "@/types/property";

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

  useLayoutEffect(() => {
    if (!isOpen) return;
    photoRefs.current[initialPhotoIndex]?.scrollIntoView({ behavior: "instant", block: "start" });
  }, [initialPhotoIndex, isOpen]);

  useLayoutEffect(() => {
    if (isOpen && !isCovered) closeButtonRef.current?.focus({ preventScroll: true });
  }, [isCovered, isOpen]);

  if (!isOpen) return null;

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
          <button className="photo-tour-header-btn" type="button" aria-label="Share listing">
            <Share size={18} aria-hidden="true" />
          </button>
          <button className="photo-tour-header-btn" type="button" aria-label="Save listing">
            <Heart size={18} aria-hidden="true" />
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
    </div>
  );
}