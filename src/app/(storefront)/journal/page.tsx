import { ImageParallax } from "@/components/ui/ImageParallax";
import Link from "next/link";

const ARTICLES = [
  {
    id: 1,
    title: "The Architecture of Cotton",
    category: "Materiality",
    date: "August 2026",
    image: "/Cap_brim_stitching_fabric_texture_202608030322.jpeg",
  },
  {
    id: 2,
    title: "Silhouette and Shadow",
    category: "Design",
    date: "July 2026",
    image: "/Model_wearing_baseball_cap_2K_202608032241.jpeg",
  },
  {
    id: 3,
    title: "Movement in the Concrete Plaza",
    category: "Lookbook",
    date: "June 2026",
    image: "/Figure_standing_in_concrete_plaza_202608032240.jpeg",
  },
  {
    id: 4,
    title: "The Urban Commute",
    category: "Lifestyle",
    date: "May 2026",
    image: "/Person_walking_city_street_2K_202608032241.jpeg",
  }
];

export default function JournalPage() {
  return (
    <div className="bg-gallery text-obsidian min-h-screen pt-48 pb-24 px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto mb-24 border-b border-obsidian/10 pb-12">
        <h1 className="font-display text-6xl md:text-8xl uppercase tracking-tight">The Journal</h1>
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-silver mt-6">
          Essays on permanence and design.
        </p>
      </div>

      <div className="max-w-screen-xl mx-auto space-y-32">
        {ARTICLES.map((article) => (
          <article key={article.id} className="flex flex-col md:flex-row gap-12 group">
            <div className="flex-1 overflow-hidden rounded-sm aspect-[4/3] bg-white border border-obsidian/10 p-2">
              <div className="w-full h-full overflow-hidden">
                <ImageParallax 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
              </div>
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <span className="font-sans text-[10px] tracking-widest uppercase text-silver mb-4">
                {article.category} — {article.date}
              </span>
              <h2 className="font-display text-4xl md:text-6xl mb-8 group-hover:text-gold transition-colors">
                {article.title}
              </h2>
              <Link href="#" className="font-sans text-xs tracking-widest uppercase border-b border-obsidian/30 pb-1 w-max hover:border-obsidian transition-colors">
                Read Essay
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
