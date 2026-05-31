"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/products";

export default function ProductGallery({ images }: { images: ProductImage[] }) {
  const [idx, setIdx] = useState(0);
  const active = images[idx];

  return (
    <div className="pg">
      <div className="pg-thumbs" role="tablist" aria-label="Product images">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={i === idx}
            aria-label={`View image ${i + 1} of ${images.length}`}
            className={`pg-thumb${i === idx ? " is-active" : ""}`}
            onClick={() => setIdx(i)}
            onMouseEnter={() => setIdx(i)}
          >
            <Image
              src={img.src}
              alt=""
              fill
              sizes="80px"
            />
          </button>
        ))}
      </div>
      <div className="pg-main">
        <Image
          key={active.src}
          src={active.src}
          alt={active.alt}
          fill
          sizes="(max-width: 1000px) 100vw, 60vw"
          priority={idx === 0}
        />
      </div>
    </div>
  );
}
