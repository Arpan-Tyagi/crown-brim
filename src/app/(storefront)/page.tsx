"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StaggeredText } from "@/components/ui/StaggeredText";
import { ImageParallax } from "@/components/ui/ImageParallax";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero Parallax
    gsap.to(heroRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Horizontal Scroll Gallery
    const track = trackRef.current;
    if (track) {
      // We calculate how much the track overflows its parent container
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth * 0.7); // 70% width of the right container
      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: galleryRef.current,
        start: "top top",
        end: () => `+=${Math.abs(getScrollAmount())}`,
        pin: true,
        animation: tween,
        scrub: 1,
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="bg-obsidian text-gallery">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-screen overflow-hidden">
        <div ref={heroRef} className="absolute inset-0">
          <Image
            src="/Figure_standing_in_concrete_plaza_202608032240.jpeg"
            alt="Luxury Cap Model"
            fill
            priority
            className="object-contain object-center opacity-60"
          />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mix-blend-exclusion">
          <h1 className="font-display text-8xl md:text-[12vw] leading-none uppercase text-gallery tracking-tighter mix-blend-difference">
            <StaggeredText text="Absolute" delay={0.5} />
            <br />
            <StaggeredText text="Intent." delay={1.2} />
          </h1>
          <p className="mt-8 font-sans text-xs tracking-[0.3em] uppercase text-silver">
            The New Standard in Headwear
          </p>
        </div>
      </section>

      {/* 2. CRAFTSMANSHIP / BRAND STORY */}
      <section className="py-48 px-6 md:px-24 flex flex-col md:flex-row gap-24 items-center bg-gallery text-obsidian rounded-t-[3rem] -mt-12 relative z-10">
        <div className="flex-1 space-y-12 max-w-2xl">
          <h2 className="font-display text-5xl md:text-7xl leading-tight">
            Forged in Silence. <br />
            Worn Loudly.
          </h2>
          <div className="font-sans text-sm md:text-base leading-relaxed tracking-wide space-y-6 opacity-80">
            <p>
              We reject the ubiquitous. In a world saturated with ephemeral trends and disposable
              garments, Crown & Brim exists as a monolith of permanence.
            </p>
            <p>
              Every seam, every contour, every millimeter of our luxury caps is engineered with
              an obsessive attention to structural integrity. This is not just a hat. It is an
              architectural triumph for the human silhouette.
            </p>
          </div>
        </div>
        <div className="flex-1 w-full aspect-[3/4] relative">
          <ImageParallax
            src="/Tailor_stitching_baseball_cap_brim_202608032240.jpeg"
            alt="Craftsmanship detail"
            className="w-full h-full rounded-sm"
          />
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS (HORIZONTAL SCROLL) */}
      <section ref={galleryRef} className="h-screen bg-obsidian text-gallery relative flex">
        {/* Left Static Title Area */}
        <div className="w-[30%] h-full flex flex-col justify-center px-12 z-20 border-r border-gallery/10 bg-obsidian">
          <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-silver">
            Featured Collections
          </h3>
          <h2 className="font-display text-6xl mt-6 leading-none">The Archives</h2>
          <p className="font-sans text-sm tracking-wide text-silver mt-8 max-w-xs leading-relaxed">
            Explore our defining silhouettes. Each piece is an uncompromising study in geometry, materiality, and permanence.
          </p>
        </div>

        {/* Right Scrolling Track with Fade Masks */}
        <div className="w-[70%] h-full relative overflow-hidden">
          {/* Fade Masks */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-obsidian to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-obsidian to-transparent z-10 pointer-events-none" />

          {/* The Track Container */}
          <div className="h-full flex items-center overflow-hidden">
            <div ref={trackRef} className="flex gap-16 px-32 w-max items-center">
              {[
                { name: "The Vanguard", img: "/Model_wearing_black_cap_2K_202608030322.jpeg" },
                { name: "Obsidian Core", img: "/Baseball_cap_on_stone_plinth_202608030324.jpeg" },
                { name: "Gallery White", img: "/White_baseball_cap_on_plinth_202608030323.jpeg" },
                { name: "Brushed Gold", img: "/Gold_baseball_cap_on_plinth_202608030323.jpeg" },
                { name: "Ash Grey", img: "/Ash_Grey_baseball_cap_stone_202608030322.jpeg" },
                { name: "Navy Minimalist", img: "/Navy_minimalist_baseball_cap_2K_202608032240.jpeg" },
                { name: "Atelier", img: "/Fashion_designer_studio_atelier_2K_202608032239.jpeg" },
                { name: "Concrete Plaza", img: "/Figure_standing_in_concrete_plaza_202608032240.jpeg" },
                { name: "Model Gold", img: "/Model_wearing_gold_baseball_cap_202608032240.jpeg" },
                { name: "Model White", img: "/Model_wearing_white_cap_2K_202608032241.jpeg" },
                { name: "City Street", img: "/Person_walking_city_street_2K_202608032241.jpeg" },
                { name: "Tailor Stitching", img: "/Tailor_stitching_baseball_cap_brim_202608032240.jpeg" },
              ].map((item, i) => (
                <div key={i} className="w-[30vw] flex-shrink-0 group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden rounded-sm relative border border-gallery/10 bg-gallery/5">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    />
                  </div>
                  <div className="flex justify-between items-center mt-6">
                    <h4 className="font-display text-2xl uppercase tracking-wide group-hover:text-gold transition-colors">{item.name}</h4>
                    <span className="font-sans text-[10px] tracking-[0.2em] text-silver uppercase opacity-0 group-hover:opacity-100 transition-opacity">Explore</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
