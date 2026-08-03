import { ArrowUpRight, ArrowDownRight, DollarSign, Users, Package } from "lucide-react";

export default function DashboardOverview() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-end border-b border-obsidian/10 pb-6">
        <div>
          <h1 className="font-display text-4xl uppercase tracking-wider">Metrics Overview</h1>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-silver mt-2">Real-time telemetry</p>
        </div>
      </header>

      {/* Bento Grid layout for metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric 1 */}
        <div className="bg-white border border-obsidian/10 p-6 rounded-sm shadow-sm flex flex-col justify-between h-48 group hover:border-obsidian/30 transition-colors">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-obsidian/5 rounded-sm">
              <DollarSign className="w-5 h-5 text-obsidian" />
            </div>
            <span className="flex items-center text-xs font-sans tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded-sm">
              +14% <ArrowUpRight className="w-3 h-3 ml-1" />
            </span>
          </div>
          <div>
            <h3 className="font-sans text-xs uppercase tracking-widest text-silver">Total Revenue</h3>
            <p className="font-display text-4xl mt-2">$124,500</p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white border border-obsidian/10 p-6 rounded-sm shadow-sm flex flex-col justify-between h-48 group hover:border-obsidian/30 transition-colors">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-obsidian/5 rounded-sm">
              <Package className="w-5 h-5 text-obsidian" />
            </div>
            <span className="flex items-center text-xs font-sans tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded-sm">
              +8% <ArrowUpRight className="w-3 h-3 ml-1" />
            </span>
          </div>
          <div>
            <h3 className="font-sans text-xs uppercase tracking-widest text-silver">Orders Dispatched</h3>
            <p className="font-display text-4xl mt-2">842</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white border border-obsidian/10 p-6 rounded-sm shadow-sm flex flex-col justify-between h-48 group hover:border-obsidian/30 transition-colors">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-obsidian/5 rounded-sm">
              <Users className="w-5 h-5 text-obsidian" />
            </div>
            <span className="flex items-center text-xs font-sans tracking-widest text-rose-600 bg-rose-50 px-2 py-1 rounded-sm">
              -2% <ArrowDownRight className="w-3 h-3 ml-1" />
            </span>
          </div>
          <div>
            <h3 className="font-sans text-xs uppercase tracking-widest text-silver">Active Clients</h3>
            <p className="font-display text-4xl mt-2">1,204</p>
          </div>
        </div>

        {/* Chart Area placeholder (Spans 2 cols) */}
        <div className="md:col-span-2 bg-white border border-obsidian/10 p-6 rounded-sm shadow-sm h-96 flex flex-col">
          <h3 className="font-sans text-xs uppercase tracking-widest text-silver mb-6">Revenue Trajectory</h3>
          <div className="flex-1 flex items-end gap-2">
            {/* Minimalist fake bar chart */}
            {[40, 60, 45, 80, 55, 90, 75, 100, 85, 95, 60, 110].map((h, i) => (
              <div key={i} className="flex-1 bg-obsidian/10 hover:bg-gold transition-colors duration-500 rounded-t-sm" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </div>

        {/* Recent Activity (Spans 1 col) */}
        <div className="bg-obsidian text-gallery border border-obsidian p-6 rounded-sm shadow-sm h-96 flex flex-col">
          <h3 className="font-sans text-xs uppercase tracking-widest text-silver mb-6">System Log</h3>
          <div className="space-y-6 flex-1 overflow-y-auto">
            {[
              { event: "Order #842 Processed", time: "2 min ago" },
              { event: "Inventory threshold reached: Obsidian Core", time: "45 min ago" },
              { event: "New client registration", time: "1 hour ago" },
              { event: "Database sync complete", time: "3 hours ago" },
            ].map((log, i) => (
              <div key={i} className="flex justify-between items-start border-b border-gallery/10 pb-4">
                <p className="font-sans text-sm">{log.event}</p>
                <span className="font-sans text-[10px] tracking-widest text-silver uppercase whitespace-nowrap ml-4">{log.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
