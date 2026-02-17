"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  videoUrl?: string | null;
  title: string;
}

function getYoutubeId(url: string): string | null {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?#]+)/
  );
  return match?.[1] ?? null;
}

export function ProductGallery({
  images,
  videoUrl,
  title,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const youtubeId = videoUrl ? getYoutubeId(videoUrl) : null;

  const totalItems = images.length + (youtubeId ? 1 : 0);
  const isVideo = youtubeId && selectedIndex === images.length;

  return (
    <div className="space-y-3">
      {/* Main display */}
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
        {isVideo ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={`${title} - Vídeo`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        ) : images[selectedIndex] ? (
          <Image
            src={images[selectedIndex]}
            alt={`${title} - Imagem ${selectedIndex + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 60vw"
            priority={selectedIndex === 0}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Sem imagem
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {totalItems > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setSelectedIndex(i)}
              className={cn(
                "relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-md border-2 transition-colors",
                selectedIndex === i
                  ? "border-primary"
                  : "border-transparent hover:border-muted-foreground/50"
              )}
            >
              <Image
                src={src}
                alt={`${title} - Thumb ${i + 1}`}
                fill
                className="object-cover"
                sizes="96px"
              />
            </button>
          ))}
          {youtubeId && (
            <button
              onClick={() => setSelectedIndex(images.length)}
              className={cn(
                "flex h-16 w-24 flex-shrink-0 items-center justify-center rounded-md border-2 bg-muted text-xs text-muted-foreground transition-colors",
                selectedIndex === images.length
                  ? "border-primary"
                  : "border-transparent hover:border-muted-foreground/50"
              )}
            >
              ▶ Vídeo
            </button>
          )}
        </div>
      )}
    </div>
  );
}
