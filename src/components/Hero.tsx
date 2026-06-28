"use client";

import { motion } from "framer-motion";

export function Hero() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-60"
      >
        <source src="/assets/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Overlay gradient for better text readability */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-dark/40 via-transparent to-dark z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-bebas text-white uppercase tracking-wider shadow-black drop-shadow-2xl"
        >
          Unleash Your <span className="text-[#FF3333]">Potential</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-lg md:text-xl text-foreground-muted max-w-2xl font-inter"
        >
          Premium protein and performance supplements to fuel your toughest workouts.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          onClick={scrollToProducts}
          className="mt-10 px-8 py-4 bg-[#FF3333] hover:bg-[#ff6666] text-white font-bebas tracking-widest text-2xl uppercase transition-colors"
        >
          Shop Now
        </motion.button>
      </div>
    </div>
  );
}
