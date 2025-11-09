"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<any | null>(null);

  useEffect(() => {
    function update(time: number) {
      // Sync Lenis' RAF with GSAP ticker
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);

    // 🔥 Keep ScrollTrigger in sync with Lenis
    const lenis = lenisRef.current?.lenis;
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
    }

    return () => {
      gsap.ticker.remove(update);
      lenis?.off("scroll", ScrollTrigger.update);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false, // disable Lenis' internal RAF (GSAP controls it)
        lerp: 0.1, // lower = smoother
        smoothWheel: true,
        duration: 1.2,
      }}
    >
      {children}
    </ReactLenis>
  );
}
