"use client";

import { ReactNode, useEffect, useRef } from "react";
import Lenis from "lenis";

export default function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true, // Automatically handles RAF loop
      duration: 1.2, // Smooth scroll duration (seconds)
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Premium easing
      touchMultiplier: 2, // Slightly faster on touch
      infinite: false,
      anchors: true, // Enables anchor link support
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
