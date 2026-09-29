"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { PropertyImage } from "@/types/property";

interface LightboxProps {
  images: PropertyImage[];
  index: number | null;
  direction: "next" | "previous";
  onClose: () => void;
  onNavigate: (index: number, direction: "next" | "previous") => void;
}

export default function Lightbox({ images, index, direction, onClose, onNavigate }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  if (index === null) return null;

  const image = images[index];
  const navigate = (offset: number) => {
    const nextIndex = Math.min(images.length - 1, Math.max(0, index + offset));
    if (nextIndex !== index) onNavigate(nextIndex, offset > 0 ? "next" : "previous");
  };
  const trapFocus = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab") return;
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), [tabindex]:not([tabindex='-1'])");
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

  return (
    <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onKeyDown={trapFocus} onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <header className="photo-lightbox-header">
        <button ref={closeButtonRef} type="button" className="photo-lightbox-control" onClick={onClose} aria-label="Close photo viewer">
          <X size={22} aria-hidden="true" />
        </button>
        <span aria-live="polite">{index + 1} of {images.length}</span>
        <span className="photo-lightbox-header-spacer" aria-hidden="true" />
      </header>
      <button type="button" className="photo-lightbox-arrow photo-lightbox-previous" onClick={() => navigate(-1)} aria-label="Previous photo" disabled={index === 0}>
        <ArrowLeft size={22} aria-hidden="true" />
      </button>
      <figure className="photo-lightbox-figure">
        <Image key={image.id} className={`photo-lightbox-image photo-lightbox-image-${direction}`} src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 900px) 86vw, 76vw" quality={100} priority />
        <figcaption>{image.alt}</figcaption>
      </figure>
      <button type="button" className="photo-lightbox-arrow photo-lightbox-next" onClick={() => navigate(1)} aria-label="Next photo" disabled={index === images.length - 1}>
        <ArrowRight size={22} aria-hidden="true" />
      </button>
    </div>
  );
}