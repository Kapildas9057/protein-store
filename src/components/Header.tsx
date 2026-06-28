"use client";

import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

export function Header() {
  const { cart, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? "bg-dark/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="text-3xl font-bebas text-white uppercase tracking-widest">
          GYM<span className="text-[#FF3333]">CORE</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 font-inter text-sm font-medium">
          <a href="#" className="text-white hover:text-[#FF3333] transition-colors">Home</a>
          <a href="#shop" className="text-white hover:text-[#FF3333] transition-colors">Shop Gear</a>
          <a href="#shop" className="text-white hover:text-[#FF3333] transition-colors">Categories</a>
        </nav>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 text-white hover:text-[#FF3333] transition-colors"
          aria-label="Open Cart"
        >
          <ShoppingCart size={24} />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 bg-[#FF3333] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
