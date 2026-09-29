"use client";

import Image from "next/image";
import { Images } from "lucide-react";
import type { PropertyImage } from "@/types/property";

interface PropertyGalleryProps {
  images: PropertyImage[];
  onImageClick?: (image: PropertyImage, index: number, trigger: HTMLButtonElement) => void;
  onShowAllPhotos?: (trigger: HTMLButtonElement) => void;
}

interface GalleryTileProps {
  image: PropertyImage;
  index: number;
  onClick: (trigger: HTMLButtonElement) => void;
}

function GalleryTile({ image, index, onClick }: GalleryTileProps) {
  return (
    <button
      className={`gallery-tile gallery-tile-${index + 1}`}
      type="button"
      aria-label={`View ${image.room.toLowerCase()} photo`}
      onClick={(event) => onClick(event.currentTarget)}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={index === 0}
        sizes={index === 0 ? "(max-width: 1120px) 55vw, 620px" : "(max-width: 1120px) 27vw, 300px"}
        className="gallery-image"
      />
    </button>
  );
}

export default function PropertyGallery({ images, onImageClick, onShowAllPhotos }: PropertyGalleryProps) {
  return (
    <section className="property-gallery" id="photos" aria-label="Property photos">
      {images.slice(0, 5).map((image, index) => (
        <GalleryTile key={image.id} image={image} index={index} onClick={(trigger) => onImageClick?.(image, index, trigger)} />
      ))}
      <button className="show-photos-button" type="button" onClick={(event) => onShowAllPhotos?.(event.currentTarget)}>
        <Images size={16} aria-hidden="true" /> Show all photos
      </button>
    </section>
  );
}