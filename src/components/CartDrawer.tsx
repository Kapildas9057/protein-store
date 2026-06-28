"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const tax = cartTotal * 0.18; // 18% GST mock
  const finalTotal = cartTotal + tax;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setIsProcessing(true);

    try {
      // Simulate API call for creating order
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Simulate Razorpay mock payment success
      clearCart();
      setIsCartOpen(false);
      router.push("/order-success");
      
    } catch (error) {
      console.error("Checkout failed", error);
      alert("Checkout failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0a0a0a] border-l border-white/10 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-dark/50">
              <h2 className="text-2xl font-bebas flex items-center gap-2">
                <ShoppingBag className="text-[#FF3333]" /> Your Cart
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
              >
                <X />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-foreground-muted">
                  <ShoppingBag size={48} className="mb-4 opacity-20" />
                  <p className="font-inter">Your cart is empty.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 glass rounded-lg items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-contain" />
                    <div className="flex-1">
                      <h4 className="font-bold text-sm">{item.name}</h4>
                      <p className="text-[#FF3333] font-bebas text-lg">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                      
                      <div className="flex items-center gap-3 mt-2">
                        <button 
                          onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeFromCart(item.id)}
                          className="w-6 h-6 flex items-center justify-center bg-white/10 rounded hover:bg-[#FF3333] transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center bg-white/10 rounded hover:bg-[#FF3333] transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 bg-dark border-t border-white/10">
                <div className="space-y-3 mb-6 font-inter text-sm text-foreground-muted">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white">₹{cartTotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes (18%)</span>
                    <span className="text-white">₹{tax.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bebas text-white pt-3 border-t border-white/10">
                    <span>Total</span>
                    <span className="text-[#FF3333]">₹{finalTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full py-4 bg-[#FF3333] hover:bg-[#ff6666] text-white font-bebas text-xl uppercase tracking-wider rounded transition-colors disabled:opacity-50"
                >
                  {isProcessing ? "Processing..." : "Checkout Now"}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
