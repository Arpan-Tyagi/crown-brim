"use client";

import Link from "next/link";
import { MagneticButton } from "../ui/MagneticButton";
import { useCartStore } from "@/lib/store";

export function Header() {
  const { openCart, items } = useCartStore();
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 w-full z-50 mix-blend-difference px-6 py-8 flex justify-between items-center text-gallery mix-blend-exclusion">
      <Link href="/" className="font-display text-2xl uppercase tracking-widest font-bold flex items-center gap-2">
        <span>CROWN</span>
        <span className="text-gold">&</span>
        <span>BRIM</span>
      </Link>

      <nav className="hidden md:flex gap-12 font-sans text-xs tracking-[0.2em] uppercase font-medium">
        <Link href="/shop" className="hover:text-gold transition-colors">Shop Collection</Link>
        <Link href="/journal" className="hover:text-gold transition-colors">Journal</Link>
        <Link href="/about" className="hover:text-gold transition-colors">Atelier</Link>
      </nav>

      <div onClick={openCart}>
        <MagneticButton className="font-sans text-xs tracking-[0.1em] uppercase border border-gallery/30 px-6 py-2 hover:bg-gallery hover:text-obsidian transition-colors">
          Cart ({totalItems})
        </MagneticButton>
      </div>
    </header>
  );
}
