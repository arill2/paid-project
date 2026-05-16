import { PRODUCTS } from "@/src/constants";
import ProductCard from "@/src/components/ProductCard";
import Navbar from "@/src/components/Navbar";
import { motion } from "motion/react";

export default function TShirtPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100">
      <Navbar />

      {/* Header Banner */}
      <div className="pt-28 md:pt-48 pb-12 md:pb-24 px-5 sm:px-8 md:px-12 border-b border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <span className="text-[10px] font-bold tracking-[0.5em] text-zinc-500 mb-4 md:mb-6 uppercase">Collection 01 / Archive</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-3 md:mb-4">T-SHIRT PAGE</h1>
          <p className="font-script text-xl md:text-2xl text-zinc-500 lowercase">living in the moment</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-12 md:py-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 sm:gap-x-8 md:gap-x-12 md:gap-y-24"
        >
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {/* Pagination */}
        <div className="mt-16 md:mt-32 flex justify-center gap-4 md:gap-6 text-[10px] font-bold tracking-[0.2em]">
          <motion.span whileHover={{ y: -2 }} className="border border-white/40 text-white px-4 py-2 cursor-pointer">1</motion.span>
          <motion.span whileHover={{ y: -2 }} className="text-zinc-600 px-4 py-2 cursor-pointer hover:text-white transition-colors">2</motion.span>
          <motion.span whileHover={{ y: -2 }} className="text-zinc-600 px-4 py-2 cursor-pointer hover:text-white transition-colors">3</motion.span>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/yournumber"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-5 md:bottom-12 md:right-12 z-50 bg-[#25D366] text-white px-5 md:px-8 py-3 md:py-4 rounded-full flex items-center gap-2 md:gap-3 shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:scale-105 transition-all duration-300"
      >
        <span className="text-[11px] font-bold tracking-[0.1em] uppercase">Chat with us</span>
      </a>

      {/* Footer */}
      <footer className="px-5 sm:px-8 md:px-12 py-8 md:py-10 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.3em] text-zinc-600 gap-4">
          <div>&copy; 2026 LIV IN MILLE STUDIO</div>
          <div className="flex gap-6 md:gap-8">
            <span className="hover:text-white cursor-pointer transition-colors">Shipping</span>
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
