"use client";

import { useState } from "react";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  posterSrc?: string;
  posterSrcSet?: string;
  sizes?: string;
  isLcp?: boolean;
}

export default function YouTubeEmbed({
  videoId,
  title,
  posterSrc,
  posterSrcSet,
  sizes = "(max-width: 832px) calc(100vw - 32px), 800px",
  isLcp = false,
}: YouTubeEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <div className="relative w-full aspect-video bg-black">
        <iframe
          className="absolute top-0 left-0 w-full h-full border-0"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  const resolvedSrc =
    posterSrc || `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Putar video: ${title}`}
      className="group relative block w-full aspect-video bg-black overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolvedSrc}
        srcSet={posterSrcSet}
        sizes={posterSrcSet ? sizes : undefined}
        alt={title}
        width={1280}
        height={720}
        fetchPriority={isLcp ? "high" : undefined}
        loading={isLcp ? undefined : "lazy"}
        decoding={isLcp ? "sync" : "async"}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/30 flex items-center justify-center transition-colors group-hover:bg-black/30"
      >
        <span className="w-16 h-12 sm:w-20 sm:h-14 rounded-2xl bg-[#E11D48] group-hover:bg-[#BE123C] text-white flex items-center justify-center shadow-2xl transition-transform duration-200 group-hover:scale-110">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
      <span className="absolute top-3 left-4 right-4 text-left text-white text-sm sm:text-base font-semibold drop-shadow line-clamp-1">
        {title}
      </span>
    </button>
  );
}
