"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useParams } from "next/navigation";
import { useCartStore } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { addItem, openCart } = useCartStore();
  
  // Determine images based on slug
  let productImages = [
    "/Baseball_cap_on_stone_plinth_202608030324.jpeg",
    "/Model_wearing_black_cap_2K_202608030322.jpeg",
    "/Cap_brim_stitching_fabric_texture_202608030322.jpeg",
  ];

  if (slug === "brushed-gold") {
    productImages = [
      "/Gold_baseball_cap_on_plinth_202608030323.jpeg",
      "/Model_wearing_gold_baseball_cap_202608032240.jpeg",
      "/Gold_baseball_cap_on_plinth_202608030322.jpeg",
    ];
  } else if (slug === "gallery-white" || slug === "pure-white") {
    productImages = [
      "/White_baseball_cap_on_plinth_202608030323.jpeg",
      "/Model_wearing_white_cap_2K_202608032241.jpeg",
      "/Cap_brim_stitching_fabric_texture_202608030322.jpeg",
    ];
  } else if (slug === "silicon-ash") {
    productImages = [
      "/Ash_Grey_baseball_cap_stone_202608030322.jpeg",
      "/Baseball_cap_on_stone_plinth_202608032239.jpeg",
      "/Black_baseball_cap_interior_detail_202608032240.jpeg",
    ];
  } else if (slug === "navy-minimalist") {
    productImages = [
      "/Navy_minimalist_baseball_cap_2K_202608032240.jpeg",
      "/Tailor_stitching_baseball_cap_brim_202608032240.jpeg",
      "/Figure_standing_in_concrete_plaza_202608032240.jpeg",
    ];
  } else if (slug === "vanguard-black") {
    productImages = [
      "/Model_wearing_black_cap_2K_202608030322.jpeg",
      "/Black_baseball_cap_interior_detail_202608032240.jpeg",
      "/Tailor_stitching_baseball_cap_brim_202608032240.jpeg",
    ];
  }

  // Fake data for rapid prototyping based on slug
  const product = {
    name: (slug as string)?.replace("-", " ") || "The Vanguard",
    price: "$240",
    description: "An architectural triumph. The Vanguard is forged from premium Italian spun cotton with a reinforced, hand-stitched brim. Designed to hold its silhouette flawlessly, irrespective of the elements.",
    details: ["100% Italian Cotton", "Hand-stitched structured brim", "Adjustable matte-silver clasp", "Engineered in Milan"],
    images: productImages
  };

  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // We want the right side (details) to scroll while the left side (images) stays sticky
    // But since the left side is taller (multiple images), we actually stick the RIGHT side 
    // while scrolling past the left side images on desktop.
    
    // In CSS we just use `sticky top-32`. No need for heavy GSAP pin if CSS sticky works flawlessly.
    // However, we will add a slight fade-in stagger to the details.
    
    gsap.fromTo(
      ".pdp-detail-item",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <div className="bg-gallery text-obsidian min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-screen-2xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
        
        {/* LEFT: Image Stack */}
        <div ref={leftRef} className="flex-1 space-y-12 w-full md:w-3/5">
          {product.images.map((img, i) => (
            <div key={i} className="w-full aspect-[4/5] bg-white p-4 border border-obsidian/10 rounded-sm">
              <img src={img} alt={`${product.name} detail ${i}`} className="w-full h-full object-cover mix-blend-multiply" />
            </div>
          ))}
        </div>

        {/* RIGHT: Sticky Details */}
        <div ref={rightRef} className="flex-1 w-full md:w-2/5 md:sticky md:top-32 h-fit space-y-12">
          <div className="pdp-detail-item border-b border-obsidian/10 pb-8">
            <h1 className="font-display text-5xl md:text-6xl uppercase capitalize">{product.name}</h1>
            <p className="font-sans text-lg mt-4">{product.price}</p>
          </div>
          
          <div className="pdp-detail-item">
            <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-silver mb-4">Description</h3>
            <p className="font-sans text-sm leading-loose opacity-80 max-w-md">
              {product.description}
            </p>
          </div>

          <div className="pdp-detail-item">
            <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-silver mb-4">Specifications</h3>
            <ul className="space-y-2">
              {product.details.map((detail, i) => (
                <li key={i} className="font-sans text-sm tracking-wide flex items-center gap-4">
                  <span className="w-1 h-1 bg-obsidian block rounded-full" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          <div className="pdp-detail-item pt-8" onClick={() => {
            addItem({
              id: slug as string,
              name: product.name,
              price: product.price,
              image: product.images[0],
              quantity: 1
            });
            openCart();
          }}>
            <MagneticButton className="w-full md:w-auto bg-obsidian text-gallery px-12 py-4 uppercase font-sans text-xs tracking-widest hover:bg-gold hover:text-obsidian transition-colors">
              Add to Cart
            </MagneticButton>
          </div>
        </div>

      </div>
    </div>
  );
}
