"use client";

import Image from "next/image";
import { useState } from "react";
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
  const [imageUnavailable, setImageUnavailable] = useState(!image);

  return (
    <article className="sleeping-photo-card">
      <div className={`sleeping-photo-scene sleeping-photo-${scene}`}>
        {image && !imageUnavailable && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 900px) 42vw, 390px"
            className="sleeping-photo-image"
            onError={() => setImageUnavailable(true)}
          />
        )}
        {imageUnavailable && (
          <span className="sleeping-photo-art" aria-hidden="true">
            <span className="sleeping-window" />
            <span className="sleeping-bed" />
            <span className="sleeping-nightstand" />
            {scene === "living-room" && <span className="sleeping-sofa" />}
          </span>
        )}
      </div>
      <h3>{fallbackLabel}</h3>
      <p>{bedLabel}</p>
    </article>
  );
}

export default function SleepingArrangements({ images }: SleepingArrangementsProps) {
  const bedroom = images.find((image) => image.room.toLowerCase() === "bedroom");
  const livingRoom = images.find((image) => image.room.toLowerCase() === "living room");

  return (
    <div className="sleeping-photo-grid">
      <SleepingPhoto image={bedroom} fallbackLabel="Bedroom" bedLabel="1 double bed" scene="bedroom" />
      <SleepingPhoto image={livingRoom} fallbackLabel="Living room" bedLabel="1 sofa" scene="living-room" />
    </div>
  );
}
