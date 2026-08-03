import { Search, Filter, MoreHorizontal } from "lucide-react";

const ORDERS = [
  { id: "ORD-842", customer: "Alexander Sterling", status: "PROCESSING", total: "$240", date: "Today" },
  { id: "ORD-841", customer: "Sophia Laurent", status: "SHIPPED", total: "$550", date: "Yesterday" },
  { id: "ORD-840", customer: "Jameson Wright", status: "DELIVERED", total: "$210", date: "Aug 01" },
  { id: "ORD-839", customer: "Elena Rostova", status: "PENDING", total: "$480", date: "Aug 01" },
  { id: "ORD-838", customer: "Marcus Vance", status: "CANCELLED", total: "$240", date: "Jul 30" },
];

export default function OrdersPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-end border-b border-obsidian/10 pb-6">
        <div>
          <h1 className="font-display text-4xl uppercase tracking-wider">Order Logistics</h1>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-silver mt-2">Manage dispatch and fulfillment</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-silver" />
            <input 
              type="text" 
              placeholder="SEARCH ARCHIVES..." 
              className="pl-10 pr-4 py-2 bg-white border border-obsidian/10 rounded-sm font-sans text-xs uppercase tracking-widest focus:outline-none focus:border-obsidian transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-obsidian/10 rounded-sm font-sans text-xs uppercase tracking-widest hover:bg-obsidian hover:text-gallery transition-colors">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
      </header>

      <div className="bg-white border border-obsidian/10 rounded-sm shadow-sm overflow-hidden">
        <table className="w-full text-left font-sans text-sm">
          <thead className="bg-obsidian/5 border-b border-obsidian/10 text-xs uppercase tracking-widest text-silver">
            <tr>
              <th className="px-6 py-4 font-normal">Order ID</th>
              <th className="px-6 py-4 font-normal">Customer</th>
              <th className="px-6 py-4 font-normal">Status</th>
              <th className="px-6 py-4 font-normal text-right">Total</th>
              <th className="px-6 py-4 font-normal">Date</th>
              <th className="px-6 py-4 font-normal text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-obsidian/5">
            {ORDERS.map((order) => (
              <tr key={order.id} className="hover:bg-obsidian/5 transition-colors group">
                <td className="px-6 py-4 font-mono text-xs">{order.id}</td>
                <td className="px-6 py-4">{order.customer}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-[10px] uppercase tracking-widest rounded-sm ${
                    order.status === 'DELIVERED' ? 'bg-obsidian text-gallery' : 
                    order.status === 'SHIPPED' ? 'bg-gold/20 text-obsidian' :
                    order.status === 'CANCELLED' ? 'bg-rose-100 text-rose-800' :
                    'bg-silver/20 text-obsidian'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">{order.total}</td>
                <td className="px-6 py-4 text-silver text-xs">{order.date}</td>
                <td className="px-6 py-4 text-center">
                  <button className="text-silver hover:text-obsidian transition-colors">
                    <MoreHorizontal className="w-5 h-5 mx-auto" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
