"use client";

import { useState } from "react";
import { ImageFill } from "./ImageFill";

export type GalleryImage = { src: string; alt: string; exists: boolean };

export function ProductGallery({ images, sampleLabel }: { images: GalleryImage[]; sampleLabel?: boolean }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  return (
    <div className="grid gap-4 md:grid-cols-[5.5rem_1fr]">
      {images.length > 1 && (
        <ul className="order-2 flex gap-3 md:order-1 md:flex-col" aria-label="Product images">
          {images.map((img, i) => (
            <li key={img.src} className="w-20 md:w-full">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-pressed={i === active}
                className={`relative block aspect-square w-full overflow-hidden rounded-xl bg-greige transition-opacity ${
                  i === active ? "outline outline-2 outline-offset-2 outline-teal" : "opacity-70 hover:opacity-100"
                }`}
              >
                <ImageFill src={img.src} alt={img.alt} exists={img.exists} sizes="96px" showLabel={false} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className={`relative order-1 aspect-[4/5] overflow-hidden rounded-3xl bg-greige md:order-2 ${images.length > 1 ? "" : "md:col-span-2"}`}>
        <ImageFill key={current.src} src={current.src} alt={current.alt} exists={current.exists} sizes="(min-width: 1024px) 50vw, 100vw" priority={active === 0} showLabel={false} />
        {sampleLabel && (
          <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-teal">
            Sample product
          </span>
        )}
      </div>
    </div>
  );
}
