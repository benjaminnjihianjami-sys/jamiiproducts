"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

type Props = {
  videoKey: string;
  initialPositionSec?: number;
  onProgress?: (positionSec: number, durationSec: number) => void;
  poster?: string;
};

export function VideoPlayer({ videoKey, initialPositionSec = 0, onProgress, poster }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let hls: Hls | null = null;

    async function load() {
      const video = videoRef.current;
      if (!video) return;
      setError(null);

      try {
        const res = await fetch(
          `/api/r2/sign?key=${encodeURIComponent(videoKey)}`,
          { cache: "no-store" },
        );
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error ?? `Sign failed (${res.status})`);
        }
        const { url } = (await res.json()) as { url: string };
        if (cancelled) return;

        const isHls = /\.m3u8(\?|$)/i.test(videoKey);
        if (isHls && Hls.isSupported()) {
          hls = new Hls();
          hls.loadSource(url);
          hls.attachMedia(video);
        } else if (isHls && video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = url;
        } else {
          // Native (mp4, webm, etc.)
          video.src = url;
        }

        if (initialPositionSec > 0) {
          const handler = () => {
            video.currentTime = initialPositionSec;
            video.removeEventListener("loadedmetadata", handler);
          };
          video.addEventListener("loadedmetadata", handler);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load video");
      }
    }

    load();
    return () => {
      cancelled = true;
      if (hls) hls.destroy();
    };
  }, [videoKey, initialPositionSec]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !onProgress) return;

    let last = 0;
    const handler = () => {
      const now = Date.now();
      if (now - last < 10_000) return;
      last = now;
      if (video.duration && !Number.isNaN(video.duration)) {
        onProgress(video.currentTime, video.duration);
      }
    };
    video.addEventListener("timeupdate", handler);
    video.addEventListener("pause", handler);
    video.addEventListener("ended", handler);
    return () => {
      video.removeEventListener("timeupdate", handler);
      video.removeEventListener("pause", handler);
      video.removeEventListener("ended", handler);
    };
  }, [onProgress]);

  return (
    <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-white/80 p-6 text-center">
          {error}
        </div>
      ) : null}
      <video
        ref={videoRef}
        poster={poster}
        controls
        playsInline
        className="w-full h-full"
      />
    </div>
  );
}
