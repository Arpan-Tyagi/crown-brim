import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Package, Settings, LogOut } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gallery text-obsidian flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-obsidian/10 flex flex-col justify-between sticky top-0 h-screen z-40 bg-white">
        <div className="p-8">
          <Link href="/dashboard" className="font-display text-2xl uppercase tracking-widest font-bold">
            CROWN <span className="text-gold">&</span> BRIM
            <span className="block font-sans text-[10px] tracking-widest text-silver mt-1">Operating System</span>
          </Link>
          
          <nav className="mt-16 space-y-2">
            {[
              { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
              { name: "Orders", icon: ShoppingBag, href: "/dashboard/orders" },
              { name: "Products", icon: Package, href: "/dashboard/products" },
              { name: "Settings", icon: Settings, href: "/dashboard/settings" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-4 px-4 py-3 rounded-sm font-sans text-xs tracking-widest uppercase hover:bg-obsidian hover:text-gallery transition-all duration-300 group"
              >
                <item.icon className="w-4 h-4 text-obsidian/50 group-hover:text-gold transition-colors" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-8 border-t border-obsidian/10">
          <button className="flex items-center gap-4 px-4 py-3 w-full rounded-sm font-sans text-xs tracking-widest uppercase hover:bg-obsidian/5 transition-all text-obsidian/60 hover:text-obsidian group">
            <LogOut className="w-4 h-4" />
            Terminate Session
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 md:p-12 h-screen overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
