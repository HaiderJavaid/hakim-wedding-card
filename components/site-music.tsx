"use client";

import { useEffect, useRef } from "react";

export const START_WEDDING_MUSIC_EVENT = "wedding-invitation:start-music";

export function startWeddingMusic() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(START_WEDDING_MUSIC_EVENT));
}

export function SiteMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = .38;
    audio.autoplay = true;

    const playMusic = () => {
      audio.play().then(() => {
        window.removeEventListener("pointerdown", playMusic);
        window.removeEventListener("keydown", playMusic);
      }).catch(() => undefined);
    };

    window.addEventListener(START_WEDDING_MUSIC_EVENT, playMusic);
    window.addEventListener("pointerdown", playMusic);
    window.addEventListener("keydown", playMusic);
    playMusic();
    return () => {
      window.removeEventListener(START_WEDDING_MUSIC_EVENT, playMusic);
      window.removeEventListener("pointerdown", playMusic);
      window.removeEventListener("keydown", playMusic);
    };
  }, []);

  return <audio ref={audioRef} autoPlay preload="auto" aria-hidden="true"><source src="/audio/walimatulurus-music.m4a" type="audio/mp4" /></audio>;
}
