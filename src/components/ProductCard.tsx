"use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4 }}
      className="glass rounded-xl overflow-hidden flex flex-col group relative"
    >
      <div className="relative h-64 w-full bg-[#111] overflow-hidden p-4 flex items-center justify-center">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          className="relative w-full h-full"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain filter drop-shadow-xl"
          />
        </motion.div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="text-xs uppercase tracking-widest text-[#FF3333] mb-2 font-bebas">
          {product.category}
        </div>
        <h3 className="text-xl font-bold text-white mb-2 font-inter leading-tight">
          {product.name}
        </h3>
        <p className="text-sm text-foreground-muted font-inter line-clamp-3 mb-4">
          {product.description}
        </p>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/5">
          <span className="text-2xl font-bebas text-white">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="p-3 bg-white/10 hover:bg-[#FF3333] transition-colors rounded-full text-white"
            aria-label="Add to cart"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
