import { Upload } from "lucide-react";

export default function ProductsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-end border-b border-obsidian/10 pb-6">
        <div>
          <h1 className="font-display text-4xl uppercase tracking-wider">Product Catalog</h1>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-silver mt-2">Initialize new architectural pieces</p>
        </div>
        <button className="px-6 py-2 bg-obsidian text-gallery border border-obsidian rounded-sm font-sans text-xs uppercase tracking-widest hover:bg-gold hover:text-obsidian hover:border-gold transition-colors">
          Publish Piece
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Form */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-white border border-obsidian/10 p-8 rounded-sm shadow-sm space-y-6">
            <h2 className="font-display text-2xl uppercase tracking-widest border-b border-obsidian/10 pb-4">General Information</h2>
            
            <div className="space-y-2">
              <label className="font-sans text-xs uppercase tracking-widest text-silver">Piece Nomenclature</label>
              <input 
                type="text" 
                placeholder="e.g. The Vanguard Black"
                className="w-full px-4 py-3 bg-gallery/50 border border-obsidian/10 rounded-sm font-sans text-sm focus:outline-none focus:border-obsidian focus:bg-white transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="font-sans text-xs uppercase tracking-widest text-silver">Architectural Description</label>
              <textarea 
                rows={5}
                placeholder="Detail the materials and engineering..."
                className="w-full px-4 py-3 bg-gallery/50 border border-obsidian/10 rounded-sm font-sans text-sm focus:outline-none focus:border-obsidian focus:bg-white transition-colors resize-none"
              />
            </div>
          </div>

          <div className="bg-white border border-obsidian/10 p-8 rounded-sm shadow-sm space-y-6">
            <h2 className="font-display text-2xl uppercase tracking-widest border-b border-obsidian/10 pb-4">Financials</h2>
            
            <div className="space-y-2">
              <label className="font-sans text-xs uppercase tracking-widest text-silver">Valuation (USD)</label>
              <input 
                type="number" 
                placeholder="240.00"
                className="w-full px-4 py-3 bg-gallery/50 border border-obsidian/10 rounded-sm font-sans text-sm focus:outline-none focus:border-obsidian focus:bg-white transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Right Sidebar (Uploads) */}
        <div className="space-y-8">
          <div className="bg-white border border-obsidian/10 p-8 rounded-sm shadow-sm space-y-6">
            <h2 className="font-display text-2xl uppercase tracking-widest border-b border-obsidian/10 pb-4">Visual Assets</h2>
            
            <div className="border-2 border-dashed border-obsidian/10 rounded-sm p-12 flex flex-col items-center justify-center text-center hover:border-obsidian/30 transition-colors cursor-pointer group bg-gallery/50">
              <Upload className="w-8 h-8 text-silver mb-4 group-hover:text-obsidian transition-colors" />
              <p className="font-sans text-sm mb-2">Drag and drop high-res imagery</p>
              <p className="font-sans text-xs text-silver tracking-widest uppercase">JPG, PNG up to 10MB</p>
            </div>
          </div>

          <div className="bg-white border border-obsidian/10 p-8 rounded-sm shadow-sm space-y-6">
            <h2 className="font-display text-2xl uppercase tracking-widest border-b border-obsidian/10 pb-4">Availability</h2>
            
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm">Status</span>
              <select className="bg-gallery border border-obsidian/10 px-3 py-1 rounded-sm font-sans text-xs uppercase tracking-widest focus:outline-none">
                <option>In Stock</option>
                <option>Archived</option>
                <option>Pre-Order</option>
              </select>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
