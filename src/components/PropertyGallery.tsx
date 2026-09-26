"use client";

import Image from "next/image";
import { useState } from "react";
import { Images } from "lucide-react";
import type { PropertyImage } from "@/types/property";

interface PropertyGalleryProps {
  images: PropertyImage[];
  onImageClick?: (image: PropertyImage) => void;
  onShowAllPhotos?: () => void;
}

interface GalleryTileProps {
  image: PropertyImage;
  index: number;
  onClick: () => void;
}

function GalleryTile({ image, index, onClick }: GalleryTileProps) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <button
      className={`gallery-tile gallery-tile-${index + 1}${imageUnavailable ? " has-fallback" : ""}`}
      type="button"
      aria-label={`View ${image.room.toLowerCase()} photo`}
      onClick={onClick}
    >
      <span className={`gallery-art gallery-art-${index + 1}`} aria-hidden="true">
        <span className="art-window" />
        <span className="art-furniture" />
        <span className="art-plant" />
      </span>
      {!imageUnavailable && (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={index === 0}
          sizes={index === 0 ? "(max-width: 1120px) 55vw, 620px" : "(max-width: 1120px) 27vw, 300px"}
          className="gallery-image"
          onError={() => setImageUnavailable(true)}
        />
      )}
    </button>
  );
}

export default function PropertyGallery({ images, onImageClick, onShowAllPhotos }: PropertyGalleryProps) {
  return (
    <section className="property-gallery" id="photos" aria-label="Property photos">
      {images.slice(0, 5).map((image, index) => (
        <GalleryTile key={image.id} image={image} index={index} onClick={() => onImageClick?.(image)} />
      ))}
      <button className="show-photos-button" type="button" onClick={onShowAllPhotos}>
        <Images size={16} aria-hidden="true" /> Show all photos
      </button>
    </section>
  );
}