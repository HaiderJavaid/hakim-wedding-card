"use client";

import { useEffect, useRef, useState } from "react";

export const START_WEDDING_MUSIC_EVENT = "wedding-invitation:start-music";

export function startWeddingMusic() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(START_WEDDING_MUSIC_EVENT));
}

export function SiteMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);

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

  const toggleMuted = () => {
    const audio = audioRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (!audio) return;
    audio.muted = nextMuted;
    if (!nextMuted) audio.play().catch(() => undefined);
  };

  return <><audio ref={audioRef} autoPlay preload="auto" aria-hidden="true"><source src="/audio/walimatulurus-music.m4a" type="audio/mp4" /></audio><button className="music-toggle" type="button" onClick={toggleMuted} aria-label={muted ? "Mainkan muzik" : "Matikan muzik"} aria-pressed={muted}>{muted ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10H4Z"/><path d="m17 9 4 6m0-6-4 6"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10"/></svg>}</button></>;
}
