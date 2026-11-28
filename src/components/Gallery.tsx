"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/data/products";

/** Detail gallery: large main image + clickable thumbnails. */
export default function Gallery({
  images,
  name,
  locale,
}: {
  images: ProductImage[];
  name: string;
  locale: "en" | "vi";
}) {
  const [active, setActive] = useState(0);
  const current = images[Math.min(active, images.length - 1)];
  if (!current) return null;
  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gray-100">
        <Image
          src={current.src}
          alt={locale === "vi" ? current.altVi : current.altEn}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority
          className="object-cover"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-bold text-white">
          {active + 1} / {images.length}
        </span>
      </div>
      {images.length > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${name} — ${locale === "vi" ? "ảnh" : "photo"} ${i + 1}`}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl transition sm:h-20 sm:w-28 ${
                i === active ? "ring-2 ring-brand-600 ring-offset-2" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img.src}
                alt={locale === "vi" ? img.altVi : img.altEn}
                fill
                sizes="112px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
