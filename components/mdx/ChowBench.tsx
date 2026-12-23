"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

const base = "/images/blog/chowbench";

export function ChowReplay({ clip, caption }: {
  clip: "kitchens" | "limits";
  caption: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let resume = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.35) {
        if (resume) void video.play().catch(() => {});
      } else if (entry.intersectionRatio === 0 && video.currentTime > 0) {
        resume = !video.paused;
        video.pause();
      }
    }, { threshold: [0, 0.35] });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="not-prose my-8">
      <video ref={ref} controls muted loop playsInline preload="none"
        width={1440} height={clip === "kitchens" ? 1242 : 728}
        className="block h-auto w-full rounded-xl bg-black"
        aria-label={caption} poster={base + "/" + clip + ".jpg"}
        src={base + "/" + clip + ".mp4"} />
      <figcaption className="mt-3 text-center text-sm leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}

const sizes = {
  results: [2300, 1674],
  "1-cheaper-model": [1920, 1048],
  "2-failing-often": [1920, 891],
  "3-reasoning": [1920, 1140],
  "4-mostly-cached": [1920, 1048],
  "4-limit": [1920, 590],
};

export function ChowChart({ chart, alt, caption }: {
  chart: keyof typeof sizes;
  alt: string;
  caption?: string;
}) {
  const src = base + "/" + chart + ".png";
  const [width, height] = sizes[chart];
  return (
    <figure className="not-prose my-8">
      <a href={src} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in [container-type:inline-size]">
        {/* Clip just inside the rounded artwork to hide the white corners at every size. */}
        <Image unoptimized src={src} alt={alt} width={width} height={height}
          className="block h-auto w-full [clip-path:inset(1px_round_2.8cqw)]" />
      </a>
      {caption && (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}

export function ChowComparison({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 [&_table]:my-4 [&_table]:w-full [&_table]:table-fixed [&_table]:font-sans [&_table]:text-[13px] sm:[&_table]:text-base [&_table]:tabular-nums [&_th:first-child]:text-foreground [&_th:first-child]:w-[39%] [&_th]:px-1 [&_th:first-child]:pl-0 [&_th:last-child]:pr-0 [&_th:nth-child(2)]:text-orange-800 dark:[&_th:nth-child(2)]:text-orange-300 [&_th:last-child]:text-teal-800 dark:[&_th:last-child]:text-teal-300 [&_td]:align-middle [&_tr]:border-border [&_thead]:border-border">
      {children}
    </div>
  );
}
