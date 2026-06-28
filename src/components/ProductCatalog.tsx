"use client";

import { useState, useMemo } from "react";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Search } from "lucide-react";

export function ProductCatalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category));
    return ["All", ...Array.from(cats)];
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="shop" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bebas text-white uppercase tracking-wider">
          Our <span className="text-[#FF3333]">Arsenal</span>
        </h2>
        <p className="mt-4 text-foreground-muted font-inter max-w-2xl mx-auto">
          Equip yourself with the best tools. Top-tier quality, unmatched performance.
        </p>
      </div>
      
      {/* Search and Filter Section */}
      <div className="mb-12 space-y-6">
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-foreground-muted" />
          </div>
          <input
            type="text"
            placeholder="Search for gear, supplements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white font-inter placeholder-foreground-muted focus:outline-none focus:border-[#FF3333] transition-colors"
          />
        </div>
        
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full font-inter text-sm transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-[#FF3333] text-white shadow-[0_0_15px_rgba(255,51,51,0.4)]"
                  : "bg-white/5 text-foreground-muted hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 text-foreground-muted font-inter">
          No products found matching your criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
