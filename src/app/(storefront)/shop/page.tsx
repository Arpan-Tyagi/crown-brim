import Link from "next/link";
import { ImageParallax } from "@/components/ui/ImageParallax";

const PRODUCTS = [
  { slug: "vanguard-black", name: "The Vanguard", price: "$240", img: "/Model_wearing_black_cap_2K_202608030322.jpeg" },
  { slug: "obsidian-core", name: "Obsidian Core", price: "$210", img: "/Baseball_cap_on_stone_plinth_202608030324.jpeg" },
  { slug: "gallery-white", name: "Gallery White", price: "$260", img: "/White_baseball_cap_on_plinth_202608030323.jpeg" },
  { slug: "brushed-gold", name: "Brushed Gold", price: "$310", img: "/Gold_baseball_cap_on_plinth_202608030323.jpeg" },
  { slug: "silicon-ash", name: "Silicon Ash", price: "$240", img: "/Ash_Grey_baseball_cap_stone_202608030322.jpeg" },
  { slug: "navy-minimalist", name: "Navy Minimalist", price: "$220", img: "/Navy_minimalist_baseball_cap_2K_202608032240.jpeg" },
  { slug: "pure-white", name: "Pure White Model Edition", price: "$260", img: "/Model_wearing_white_cap_2K_202608032241.jpeg" },
];

export default function ShopPage() {
  return (
    <div className="bg-gallery text-obsidian min-h-screen pt-48 pb-24 px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-end mb-24 border-b border-obsidian/10 pb-12">
        <h1 className="font-display text-6xl md:text-8xl uppercase tracking-tight">The Collection</h1>
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-silver max-w-xs mt-6 md:mt-0">
          Engineered for absolute permanence. Showing all pieces.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-24 max-w-screen-2xl mx-auto">
        {PRODUCTS.map((product, idx) => {
          // Create an asymmetric grid layout
          // Evens take 5 cols on the left, Odds take 5 cols on the right, some take 7
          let colSpan = "md:col-span-5";
          let colStart = "";
          
          if (idx % 3 === 0) {
            colSpan = "md:col-span-6 md:col-start-1";
          } else if (idx % 3 === 1) {
            colSpan = "md:col-span-4 md:col-start-9";
          } else {
            colSpan = "md:col-span-8 md:col-start-3";
          }

          return (
            <Link href={`/product/${product.slug}`} key={product.slug} className={`group ${colSpan} ${colStart}`}>
              {/* Double-Bezel Aesthetic (Doppelrand) via padding and dual borders */}
              <div className="p-4 border border-obsidian/10 bg-white shadow-sm group-hover:border-obsidian/30 transition-colors duration-500 relative rounded-sm">
                <div className="aspect-[3/4] overflow-hidden rounded-sm bg-gallery">
                  <ImageParallax
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 mix-blend-multiply"
                  />
                </div>
              </div>
              <div className="flex justify-between items-center mt-6">
                <h2 className="font-display text-2xl uppercase tracking-wide group-hover:text-gold transition-colors duration-500">
                  {product.name}
                </h2>
                <span className="font-sans text-xs tracking-widest">{product.price}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
