"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/Header";

export default function OrderSuccess() {
  return (
    <main className="min-h-screen relative flex flex-col bg-dark items-center justify-center">
      <Header />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass p-12 rounded-2xl flex flex-col items-center text-center max-w-md mx-4 mt-20"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <CheckCircle className="text-[#FF3333] w-24 h-24 mb-6" />
        </motion.div>
        
        <h1 className="text-4xl font-bebas text-white tracking-widest mb-4 uppercase">
          Order Confirmed
        </h1>
        <p className="text-foreground-muted font-inter mb-8">
          Your gear is locked in. Get ready to unleash your potential. We will send you an email when your order ships.
        </p>

        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/10 hover:bg-[#FF3333] text-white font-bebas text-xl uppercase tracking-wider rounded transition-colors"
          >
            Back to Shop
          </motion.button>
        </Link>
      </motion.div>
    </main>
  );
}
