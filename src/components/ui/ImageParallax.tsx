"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ImageParallaxProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  intensity?: number;
}

export function ImageParallax({ src, alt, className = "", priority = false, intensity = 15 }: ImageParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!containerRef.current || !imageRef.current) return;

    // Use GSAP ScrollTrigger to move the image inside its overflow-hidden container
    const animation = gsap.to(imageRef.current, {
      yPercent: intensity,
      scale: 1.05,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom", // when the top of the container hits the bottom of the viewport
        end: "bottom top",   // when the bottom of the container hits the top of the viewport
        scrub: true,
      },
    });

    return () => {
      animation.kill();
    };
  }, [intensity]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* We make the image slightly taller than the container to allow for vertical movement */}
      <div
        className="absolute top-0 left-0 w-full h-[120%] -top-[10%]"
      >
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
