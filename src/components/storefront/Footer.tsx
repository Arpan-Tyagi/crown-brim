import { StaggeredText } from "../ui/StaggeredText";

export function Footer() {
  return (
    <footer className="w-full bg-obsidian text-gallery pt-32 pb-12 px-6 border-t border-gallery/10 flex flex-col items-center">
      <div className="text-center mb-24">
        <h2 className="font-display text-7xl md:text-9xl mb-6">
          <StaggeredText text="CROWN & BRIM" />
        </h2>
        <p className="font-sans text-xs md:text-sm tracking-[0.2em] text-silver uppercase max-w-xl mx-auto leading-loose">
          The vanguard of luxury headwear. Forged in silence, worn with absolute intent.
        </p>
      </div>

      <div className="w-full flex flex-col md:flex-row justify-between items-center text-xs tracking-widest text-silver uppercase gap-8 border-t border-gallery/10 pt-12">
        <div>© {new Date().getFullYear()} CROWN & BRIM</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-gold transition-colors">Instagram</a>
          <a href="#" className="hover:text-gold transition-colors">Twitter</a>
          <a href="#" className="hover:text-gold transition-colors">Journal</a>
        </div>
        <div>All Rights Reserved.</div>
      </div>
    </footer>
  );
}
