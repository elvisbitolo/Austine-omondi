"use client";

import { useEffect, useState } from "react";
import styles from "../page.module.css";

export default function HeroBackground() {
  const [shouldPlay, setShouldPlay] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 769px) and (prefers-reduced-motion: no-preference)");
    const update = () => setShouldPlay(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  return (
    <>
      <div className={styles.heroPoster} aria-hidden="true" />
      {shouldPlay && (
        <video
          className={styles.heroVideo}
          src="/hero-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      )}
    </>
  );
}
