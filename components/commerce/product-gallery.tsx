"use client";

import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = {
  name: string;
  images: string[];
};

export function ProductGallery({ name, images }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="glass-panel relative aspect-[4/4.4] overflow-hidden rounded-[32px] p-3">
        <div className="group relative h-full overflow-hidden rounded-[24px]">
          <Image
            src={selectedImage}
            alt={name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute right-4 top-4 rounded-full bg-black/45 px-3 py-2 text-xs uppercase tracking-[0.28em] text-white">
            Hover to zoom
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedImage(image)}
            className={`glass-panel relative aspect-square overflow-hidden rounded-[22px] p-2 ${
              selectedImage === image ? "ring-2 ring-cyan-300/70" : ""
            }`}
          >
            <div className="relative h-full overflow-hidden rounded-[16px]">
              <Image src={image} alt={name} fill sizes="140px" className="object-cover" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
