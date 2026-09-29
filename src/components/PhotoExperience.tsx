"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import PropertyGallery from "@/components/PropertyGallery";
import PhotoTour from "@/components/PhotoTour";
import Lightbox from "@/components/Lightbox";
import { heroPhotoIndexes, heroPhotos, propertyPhotos } from "@/data/property";

type OverlayStage = "listing" | "tour" | "lightbox";
type SlideDirection = "next" | "previous";

interface OverlaySnapshot {
  url: string;
  stage: OverlayStage | null;
  initialPhotoIndex: number | null;
  direction: SlideDirection;
}

const PHOTO_TOUR_MODAL = "PHOTO_TOUR_SCROLLABLE";

function isPhotoIndex(index: number) {
  return Number.isInteger(index) && index >= 0 && index < propertyPhotos.length;
}

function parseTourIndex(url: URL, savedIndex: number | null) {
  if (savedIndex !== null && isPhotoIndex(savedIndex)) return savedIndex;
  const legacyIndex = Number.parseInt(url.searchParams.get("photo") ?? "", 10);
  if (isPhotoIndex(legacyIndex)) return legacyIndex;
  const modalItem = Number.parseInt(url.searchParams.get("modalItem") ?? "", 10) - 1;
  return isPhotoIndex(modalItem) ? modalItem : 0;
}

function parseModalItem(url: URL, fallback: number) {
  const photoIndex = Number.parseInt(url.searchParams.get("modalItem") ?? "", 10) - 1;
  return isPhotoIndex(photoIndex) ? photoIndex : fallback;
}

function overlayUrl(stage: Exclude<OverlayStage, "listing">, photoIndex = 0) {
  const url = new URL(window.location.href);
  url.searchParams.set("modal", PHOTO_TOUR_MODAL);
  url.searchParams.delete("photo");
  url.searchParams.delete("lightbox");
  if (stage === "lightbox") url.searchParams.set("modalItem", String(photoIndex + 1));
  else url.searchParams.delete("modalItem");
  return `${url.pathname}${url.search}${url.hash}`;
}

function listingUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("modal");
  url.searchParams.delete("photo");
  url.searchParams.delete("lightbox");
  url.searchParams.delete("modalItem");
  return `${url.pathname}${url.search}${url.hash}`;
}

function historyState(stage: OverlayStage, canGoBack: boolean, initialPhotoIndex: number, direction: SlideDirection = "next") {
  const current = window.history.state;
  const preserved = current && typeof current === "object" ? current : {};
  return {
    ...preserved,
    __photoTourStage: stage,
    __photoTourCanGoBack: canGoBack,
    __photoTourInitialIndex: initialPhotoIndex,
    __photoTourDirection: direction,
  };
}

function getHistorySnapshot() {
  const state = window.history.state;
  return JSON.stringify({
    url: window.location.href,
    stage: state?.__photoTourStage ?? null,
    initialPhotoIndex: state?.__photoTourInitialIndex ?? null,
    direction: state?.__photoTourDirection === "previous" ? "previous" : "next",
  } satisfies OverlaySnapshot);
}

function subscribeToHistory(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("photo-tour-url-change", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("photo-tour-url-change", onChange);
  };
}

function notifyHistoryChange() {
  window.dispatchEvent(new Event("photo-tour-url-change"));
}

export default function PhotoExperience() {
  const snapshotValue = useSyncExternalStore(subscribeToHistory, getHistorySnapshot, () => "");
  const snapshot: OverlaySnapshot = snapshotValue
    ? JSON.parse(snapshotValue) as OverlaySnapshot
    : { url: "", stage: null, initialPhotoIndex: null, direction: "next" };
  const currentUrl = snapshot.url ? new URL(snapshot.url) : null;
  const hasTour = currentUrl?.searchParams.get("modal") === PHOTO_TOUR_MODAL;
  const initialPhotoIndex = currentUrl ? parseTourIndex(currentUrl, snapshot.initialPhotoIndex) : 0;
  const isLightboxOpen = hasTour && currentUrl?.searchParams.has("modalItem") === true;
  const lightboxIndex = currentUrl ? parseModalItem(currentUrl, initialPhotoIndex) : initialPhotoIndex;
  const stage: OverlayStage = !hasTour ? "listing" : isLightboxOpen ? "lightbox" : "tour";
  const hasOverlay = stage !== "listing";
  const tourTriggerRef = useRef<HTMLElement | null>(null);
  const lightboxTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lockedScrollYRef = useRef(0);
  const previousStageRef = useRef<OverlayStage>("listing");

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("modal") !== PHOTO_TOUR_MODAL) return;
    const state = window.history.state;
    const initialIndex = parseTourIndex(url, state?.__photoTourInitialIndex ?? null);
    if (url.searchParams.has("modalItem")) {
      const itemIndex = parseModalItem(url, initialIndex);
      if (state?.__photoTourStage !== "lightbox") {
        window.history.replaceState(historyState("tour", false, initialIndex), "", overlayUrl("tour", initialIndex));
        window.history.pushState(historyState("lightbox", true, initialIndex), "", overlayUrl("lightbox", itemIndex));
        notifyHistoryChange();
      }
    } else if (state?.__photoTourStage !== "tour" || url.searchParams.has("photo")) {
      window.history.replaceState(historyState("tour", false, initialIndex), "", overlayUrl("tour", initialIndex));
      notifyHistoryChange();
    }
  }, [snapshotValue]);

  useEffect(() => {
    const previousStage = previousStageRef.current;
    if (previousStage === "lightbox" && stage === "tour") {
      requestAnimationFrame(() => lightboxTriggerRef.current?.focus());
    } else if (previousStage === "tour" && stage === "listing") {
      requestAnimationFrame(() => tourTriggerRef.current?.focus());
      tourTriggerRef.current = null;
    }
    previousStageRef.current = stage;
  }, [stage]);

  useLayoutEffect(() => {
    if (!hasOverlay) return;
    const body = document.body;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    };
    lockedScrollYRef.current = window.scrollY;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    body.style.position = "fixed";
    body.style.top = `-${lockedScrollYRef.current}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;
    return () => {
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      body.style.paddingRight = previous.paddingRight;
      window.scrollTo({ top: lockedScrollYRef.current, behavior: "instant" });
    };
  }, [hasOverlay]);

  const openTour = (index: number, trigger: HTMLElement) => {
    tourTriggerRef.current = trigger;
    window.history.pushState(historyState("tour", true, index), "", overlayUrl("tour"));
    notifyHistoryChange();
  };

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    lightboxTriggerRef.current = trigger;
    window.history.pushState(historyState("lightbox", true, initialPhotoIndex), "", overlayUrl("lightbox", index));
    notifyHistoryChange();
  };

  const closeLightbox = () => {
    if (window.history.state?.__photoTourCanGoBack) {
      window.history.back();
      return;
    }
    window.history.replaceState(historyState("tour", false, initialPhotoIndex), "", overlayUrl("tour", initialPhotoIndex));
    notifyHistoryChange();
  };

  const closeTour = () => {
    if (window.history.state?.__photoTourCanGoBack) {
      window.history.back();
      return;
    }
    window.history.replaceState(historyState("listing", false, initialPhotoIndex), "", listingUrl());
    notifyHistoryChange();
  };

  const navigateLightbox = (index: number, direction: SlideDirection) => {
    window.history.replaceState(historyState("lightbox", true, initialPhotoIndex, direction), "", overlayUrl("lightbox", index));
    notifyHistoryChange();
  };

  const closeLightboxFromKey = useEffectEvent(closeLightbox);
  const closeTourFromKey = useEffectEvent(closeTour);
  const navigateLightboxFromKey = useEffectEvent(navigateLightbox);

  useEffect(() => {
    if (stage !== "lightbox") return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightboxFromKey();
      } else if (event.key === "ArrowRight" && lightboxIndex < propertyPhotos.length - 1) {
        event.preventDefault();
        navigateLightboxFromKey(lightboxIndex + 1, "next");
      } else if (event.key === "ArrowLeft" && lightboxIndex > 0) {
        event.preventDefault();
        navigateLightboxFromKey(lightboxIndex - 1, "previous");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stage, lightboxIndex, initialPhotoIndex]);

  useEffect(() => {
    if (stage !== "tour") return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeTourFromKey();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stage, initialPhotoIndex]);

  return (
    <>
      <PropertyGallery
        images={heroPhotos}
        onImageClick={(_, heroIndex, trigger) => openTour(heroPhotoIndexes[heroIndex] ?? 0, trigger)}
        onShowAllPhotos={(trigger) => openTour(0, trigger)}
      />
      <PhotoTour
        images={propertyPhotos}
        isOpen={hasOverlay}
        isCovered={stage === "lightbox"}
        initialPhotoIndex={initialPhotoIndex}
        onClose={closeTour}
        onPhotoClick={openLightbox}
      />
      <Lightbox
        images={propertyPhotos}
        index={stage === "lightbox" ? lightboxIndex : null}
        direction={snapshot.direction}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </>
  );
}