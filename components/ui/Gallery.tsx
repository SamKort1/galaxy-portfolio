"use client";

import { useState } from "react";
import Image from "next/image";
import type { Media } from "@/content/work";

/** One large frame with a caption, and a strip of thumbnails that swap it. */
export function Gallery({ media }: { media: Media[] }) {
  const [active, setActive] = useState(0);
  const item = media[active];
  const fit = item.fit === "contain" ? "object-contain" : "object-cover";

  return (
    <div>
      <div className="frame relative aspect-[16/10] overflow-hidden bg-coal">
        {item.kind === "video" ? (
          <video
            key={item.src}
            src={item.src}
            poster={item.poster}
            className={`gallery-item h-full w-full ${fit}`}
            autoPlay
            muted
            loop
            playsInline
            aria-label={item.alt}
          />
        ) : (
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={`gallery-item ${fit}`}
          />
        )}
      </div>

      {media.some((m) => m.caption) ? (
        <p className="mt-3 min-h-[2.6rem] text-[13px] leading-snug text-ash">{item.caption}</p>
      ) : null}

      {media.length > 1 ? (
        <div className="mt-2 flex flex-wrap gap-2.5">
          {media.map((thumb, i) => (
            <button
              key={thumb.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show item ${i + 1} of ${media.length}`}
              aria-pressed={i === active}
              className={`thumb relative aspect-[16/10] w-20 overflow-hidden md:w-24 ${i === active ? "is-active" : ""}`}
            >
              <Image
                src={thumb.kind === "video" ? thumb.poster : thumb.src}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
              {thumb.kind === "video" ? (
                <span aria-hidden="true" className="thumb-play">
                  ▶
                </span>
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
