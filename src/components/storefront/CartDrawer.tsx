"use client";

import { useCartStore } from "@/lib/store";
import { motion, AnimatePresence } from "motion/react";
import { X, Trash2 } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";

export function CartDrawer() {
  const { isOpen, closeCart, items, removeItem } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-obsidian/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full md:w-[400px] bg-gallery text-obsidian z-[101] flex flex-col shadow-2xl border-l border-obsidian/10"
          >
            <div className="p-6 flex justify-between items-center border-b border-obsidian/10">
              <h2 className="font-display text-2xl uppercase tracking-widest">Your Cart</h2>
              <button onClick={closeCart} className="p-2 hover:bg-obsidian/5 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-50 space-y-4">
                  <p className="font-sans text-xs uppercase tracking-widest">Cart is empty</p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.div 
                      key={item.id} 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className="flex gap-4"
                    >
                      <div className="w-24 h-32 bg-white rounded-sm overflow-hidden border border-obsidian/10">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-2">
                        <div>
                          <h3 className="font-display text-lg uppercase">{item.name}</h3>
                          <p className="font-sans text-xs tracking-widest text-obsidian/70 mt-1">{item.price}</p>
                        </div>
                        <div className="flex justify-between items-end">
                          <span className="font-sans text-xs">Qty: {item.quantity}</span>
                          <button onClick={() => removeItem(item.id)} className="text-obsidian/50 hover:text-obsidian transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-obsidian/10 bg-white/50">
                <div className="flex justify-between items-center mb-6 font-display text-xl uppercase">
                  <span>Total</span>
                  <span>
                    ${items.reduce((total, item) => total + parseInt(item.price.replace("$", "")) * item.quantity, 0)}
                  </span>
                </div>
                <MagneticButton className="w-full bg-obsidian text-gallery py-4 uppercase font-sans text-xs tracking-widest hover:bg-gold hover:text-obsidian transition-colors">
                  Proceed to Checkout
                </MagneticButton>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
