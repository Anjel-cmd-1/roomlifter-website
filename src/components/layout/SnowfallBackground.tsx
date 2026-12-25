"use client";

import React, { useEffect, useState } from "react";
import Snowfall from "react-snowfall";

export function SnowfallBackground() {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [snowflakeImages, setSnowflakeImages] = useState<HTMLImageElement[]>([]);

  useEffect(() => {
    setMounted(true);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", handleMotionChange);

    const img = new Image();
    img.src = "/promo/snowflake.png";
    img.onload = () => {
      setSnowflakeImages([img]);
    };

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  if (!mounted || reducedMotion || snowflakeImages.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-screen w-screen overflow-hidden"
    >
      <Snowfall
        images={snowflakeImages}
        snowflakeCount={55}
        radius={[9, 19]}
        speed={[0.5, 1.7]}
        wind={[-0.3, 0.8]}
        rotationSpeed={[-0.8, 0.8]}
      />
    </div>
  );
}
