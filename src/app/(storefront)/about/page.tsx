import { ImageParallax } from "@/components/ui/ImageParallax";

export default function AboutPage() {
  return (
    <div className="bg-obsidian text-gallery min-h-screen pt-48 pb-24 px-6 md:px-12">
      <div className="max-w-screen-lg mx-auto">
        <h1 className="font-display text-5xl md:text-8xl uppercase leading-none mb-12">
          The <br/> Atelier
        </h1>
        
        <div className="aspect-video w-full mb-24 overflow-hidden rounded-sm bg-gallery/10">
          <ImageParallax 
            src="/Fashion_designer_studio_atelier_2K_202608032239.jpeg"
            alt="Atelier"
            className="w-full h-full object-cover opacity-60 mix-blend-screen"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-sans text-sm md:text-base leading-relaxed tracking-wide text-silver">
          <p>
            Crown & Brim was founded on a singular premise: that headwear should not be an afterthought, 
            but an architectural foundation. Our pieces are designed in silence and forged with absolute intent.
          </p>
          <p>
            We source only the heaviest Italian cotton twill and industrial-grade metals. Every piece is 
            hand-stitched to maintain a perfect geometric silhouette. We do not chase seasons; we build for permanence.
          </p>
        </div>
      </div>
    </div>
  );
}
