export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-end border-b border-obsidian/10 pb-6">
        <div>
          <h1 className="font-display text-4xl uppercase tracking-wider">System Configuration</h1>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-silver mt-2">Manage operating parameters</p>
        </div>
      </header>

      <div className="bg-white border border-obsidian/10 rounded-sm shadow-sm p-8">
        <h2 className="font-display text-2xl uppercase tracking-widest border-b border-obsidian/10 pb-4 mb-6">Global Preferences</h2>
        
        <div className="space-y-6 max-w-xl">
          <div className="flex items-center justify-between border-b border-obsidian/5 pb-4">
            <div>
              <p className="font-sans text-sm">Strict Inventory Mode</p>
              <p className="font-sans text-xs text-silver mt-1">Automatically hide out-of-stock items from the grid.</p>
            </div>
            <div className="w-12 h-6 bg-obsidian rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-obsidian/5 pb-4">
            <div>
              <p className="font-sans text-sm">Maintenance Protocol</p>
              <p className="font-sans text-xs text-silver mt-1">Suspend the storefront and display an archival holding page.</p>
            </div>
            <div className="w-12 h-6 bg-gallery border border-obsidian/20 rounded-full relative cursor-pointer">
              <div className="absolute left-1 top-1 w-4 h-4 bg-obsidian/30 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
