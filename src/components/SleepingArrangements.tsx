"use client";

import Image from "next/image";
import type { PropertyImage } from "@/types/property";

interface SleepingArrangementsProps {
  images: PropertyImage[];
}

interface SleepingPhotoProps {
  image?: PropertyImage;
  title: string;
  subtitle: string;
}

function SleepingPhoto({ image, title, subtitle }: SleepingPhotoProps) {
  return (
    <article className="sleeping-photo-card">
      <div className="sleeping-photo-frame">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            quality={100}
            unoptimized
            sizes="(max-width: 900px) 50vw, 360px"
            className="sleeping-photo-image"
          />
        )}
      </div>
      <h3 className="sleeping-card-title">{title}</h3>
      <p className="sleeping-card-subtitle">{subtitle}</p>
    </article>
  );
}

export default function SleepingArrangements({ images }: SleepingArrangementsProps) {
  // Bedroom photo: 67c61c6f-6260-4809-9510-0360e58a345d.jpeg
  const bedroom =
    images.find((img) => img.src.includes("67c61c6f")) ||
    images.find((image) => image.room.toLowerCase().includes("bedroom")) ||
    images[3];

  // Living room photo: a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg (Exact yellow wall / orange sofa photo!)
  const livingRoom =
    images.find((img) => img.src.includes("a9831aeb")) ||
    images.find((image) => image.room.toLowerCase().includes("living room")) ||
    images[0];

  return (
    <div className="sleeping-photo-grid">
      <SleepingPhoto image={bedroom} title="Bedroom" subtitle="1 double bed" />
      <SleepingPhoto image={livingRoom} title="Living room" subtitle="1 sofa" />
    </div>
  );
}
