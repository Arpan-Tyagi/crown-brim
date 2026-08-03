"use client";

import Link from "next/link";
import { MagneticButton } from "../ui/MagneticButton";
import { useCartStore } from "@/lib/store";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

export function Header() {
  const { openCart, items } = useCartStore();
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center text-gallery mix-blend-exclusion">
        <Link href="/" className="font-display text-2xl uppercase tracking-widest font-bold flex items-center gap-2 z-50">
          <span>CROWN</span>
          <span className="text-gold">&</span>
          <span>BRIM</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-12 font-sans text-xs tracking-[0.2em] uppercase font-medium">
          <Link href="/shop" className="hover:text-gold transition-colors">Shop Collection</Link>
          <Link href="/journal" className="hover:text-gold transition-colors">Journal</Link>
          <Link href="/about" className="hover:text-gold transition-colors">Atelier</Link>
        </nav>

        <div className="flex items-center gap-4 z-50">
          <div onClick={openCart}>
            <MagneticButton className="font-sans text-xs tracking-[0.1em] uppercase border border-gallery/30 px-4 md:px-6 py-2 hover:bg-gallery hover:text-obsidian transition-colors">
              Cart ({totalItems})
            </MagneticButton>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button onClick={toggleMobileMenu} className="md:hidden p-2 text-gallery hover:text-gold transition-colors">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "tween", ease: [0.77, 0, 0.175, 1], duration: 0.8 }}
            className="fixed inset-0 z-40 bg-obsidian text-gallery flex flex-col justify-center items-center"
          >
            <nav className="flex flex-col gap-8 text-center font-display text-4xl uppercase tracking-widest">
              <Link href="/shop" onClick={closeMobileMenu} className="hover:text-gold transition-colors">Shop</Link>
              <Link href="/journal" onClick={closeMobileMenu} className="hover:text-gold transition-colors">Journal</Link>
              <Link href="/about" onClick={closeMobileMenu} className="hover:text-gold transition-colors">Atelier</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
