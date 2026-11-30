"use client";

import { useEffect, useRef, useState } from "react";
import { MdPause, MdPlayArrow } from "react-icons/md";

/**
 * Intro reel. Autoplays muted unless the visitor prefers reduced motion,
 * and pauses itself while scrolled out of view to save battery.
 */
type Labels = { label: string; play: string; pause: string; playLabel: string; pauseLabel: string };

export default function HeroVideo({ t }: { t: Labels }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) userPaused.current = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          video.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <div className="group relative">
      <video
        ref={ref}
        className="block aspect-video w-full bg-[#0f0e24] object-cover"
        poster="/video/intro-poster.webp"
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={t.label}
      >
        <source src="/video/intro.mp4" type="video/mp4" />
      </video>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? t.pauseLabel : t.playLabel}
        className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-[#0f0e24]/75 py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-[#0f0e24]/90 sm:bottom-5 sm:right-5 sm:text-sm"
      >
        {playing ? <MdPause className="text-base" /> : <MdPlayArrow className="text-base" />}
        {playing ? t.pause : t.play}
      </button>
    </div>
  );
}
