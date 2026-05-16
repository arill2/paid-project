import { PRODUCTS } from "@/src/constants";
import ProductCard from "@/src/components/ProductCard";
import Navbar from "@/src/components/Navbar";
import { motion } from "motion/react";

export default function TShirtPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100">
      <Navbar />

      {/* Header Banner */}
      <div className="pt-48 pb-24 px-12 border-b border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <span className="text-[10px] font-bold tracking-[0.5em] text-zinc-500 mb-6 uppercase">Collection 01 / Archive</span>
          <h1 className="text-5xl font-black text-white tracking-widest uppercase mb-4">T-SHIRT PAGE</h1>
          <p className="font-script text-2xl text-zinc-500 lowercase">living in the moment</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-12 py-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24"
        >
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {/* Pagination as seen in Ref */}
        <div className="mt-32 flex justify-center gap-6 text-[10px] font-bold tracking-[0.2em]">
          <motion.span
            whileHover={{ y: -2 }}
            className="border border-white/40 text-white px-4 py-2 cursor-pointer"
          >
            1
          </motion.span>
          <motion.span
            whileHover={{ y: -2 }}
            className="text-zinc-600 px-4 py-2 cursor-pointer hover:text-white transition-colors"
          >
            2
          </motion.span>
          <motion.span
            whileHover={{ y: -2 }}
            className="text-zinc-600 px-4 py-2 cursor-pointer hover:text-white transition-colors"
          >
            3
          </motion.span>
        </div>
      </div>

      {/* Floating WhatsApp Chat */}
      <a
        href="https://wa.me/yournumber"
        target="_blank"
        className="fixed bottom-12 right-12 z-50 bg-[#25D366] text-white px-8 py-4 rounded-full flex items-center gap-3 shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:scale-105 transition-all duration-300"
      >
        <span className="text-[11px] font-bold tracking-[0.1em] uppercase">Chat with us</span>
      </a>

      {/* Footer Section */}
      <footer className="px-12 py-10 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex justify-between text-[9px] uppercase tracking-[0.3em] text-zinc-600">
          <div>&copy; 2026 LIV IN MILLE STUDIO</div>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer transition-colors">Shipping</span>
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
