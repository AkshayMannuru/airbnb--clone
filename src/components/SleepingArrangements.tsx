"use client";

import Image from "next/image";
import type { PropertyImage } from "@/types/property";

interface SleepingArrangementsProps {
  images: PropertyImage[];
}

interface SleepingPhotoProps {
  image?: PropertyImage;
  fallbackLabel: string;
  bedLabel: string;
  scene: "bedroom" | "living-room";
}

function SleepingPhoto({ image, fallbackLabel, bedLabel, scene }: SleepingPhotoProps) {
  return (
    <article className="sleeping-photo-card">
      <div className={`sleeping-photo-scene sleeping-photo-${scene}`}>
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 900px) 42vw, 390px"
            className="sleeping-photo-image"
          />
        )}
      </div>
      <h3>{fallbackLabel}</h3>
      <p>{bedLabel}</p>
    </article>
  );
}

export default function SleepingArrangements({ images }: SleepingArrangementsProps) {
  const bedroom = images.find((image) => image.room.toLowerCase().includes("bedroom"));
  const livingRoom = images.find((image) => image.room.toLowerCase().includes("living room"));

  return (
    <div className="sleeping-photo-grid">
      <SleepingPhoto image={bedroom} fallbackLabel="Bedroom" bedLabel="1 double bed" scene="bedroom" />
      <SleepingPhoto image={livingRoom} fallbackLabel="Living room" bedLabel="1 sofa" scene="living-room" />
    </div>
  );
}
