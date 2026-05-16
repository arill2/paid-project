import { useParams, useNavigate } from "react-router-dom";
import { PRODUCTS } from "@/src/constants";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft } from "lucide-react";
import { motion } from "motion/react";
import ZoomImage from "@/src/components/ZoomImage";
import Navbar from "@/src/components/Navbar";
import { animate } from "animejs";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState("M");
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (buttonRef.current) {
      animate(buttonRef.current, {
        scale: [0.98, 1],
        opacity: [0, 1],
        duration: 1200,
        easing: "easeOutElastic(1, .8)",
        delay: 800
      });
    }
  }, []);

  if (!product) return <div className="p-20 text-center text-zinc-100 bg-[#0a0a0a] min-h-screen">Product not found.</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100">
      <Navbar />
      <div className="pt-40 pb-32 max-w-7xl mx-auto px-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-3 text-[10px] font-bold tracking-[0.4em] uppercase mb-16 opacity-40 hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-4 h-4" />
          BACK TO ARCHIVE
        </button>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-12 gap-0"
        >
          {/* Left: Image Section */}
          <div className="col-span-12 lg:col-span-7 pr-0 lg:pr-16">
            <div className="flex flex-col gap-12">
              <motion.div 
                layoutId={`image-${product.id}`}
                className="bg-zinc-900/50 p-12 flex items-center justify-center border border-white/5 shadow-2xl"
              >
                <ZoomImage
                  src={product.frontImage}
                  alt={product.name}
                  className="w-full max-w-[500px] aspect-[3/4] shadow-2xl"
                  zoomScale={2}
                />
              </motion.div>
              {product.backImage && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-zinc-900/50 p-12 flex items-center justify-center border border-white/5 shadow-2xl"
                >
                  <ZoomImage
                    src={product.backImage}
                    alt={product.name + " back"}
                    className="w-full max-w-[500px] aspect-[3/4] shadow-2xl"
                    zoomScale={2}
                  />
                </motion.div>
              )}
            </div>
          </div>

          {/* Right: Info Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="col-span-12 lg:col-span-5 pt-16 lg:pt-0 sticky top-40 h-fit"
          >
             <div className="pl-0 lg:pl-16">
                <div className="mb-12">
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: 32 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                      className="h-[1px] bg-[var(--color-silver)]"
                    ></motion.div>
                    <span className="text-[10px] text-zinc-500 font-bold tracking-[0.4em] uppercase">
                      T-SHIRTS, NEW ARRIVALS, SHOP ALL
                    </span>
                  </div>
                  <h1 className="text-4xl font-black text-white tracking-tighter leading-tight mb-4 uppercase">
                    {product.name}
                  </h1>
                  <p className="text-sm font-medium text-zinc-300">
                    Rp {product.price.toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="mb-10">
                  <label className="text-[11px] font-bold tracking-[0.2em] uppercase block mb-3 text-zinc-500">
                    SIZE
                  </label>
                  <div className="relative">
                    <select
                      value={selectedSize}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      className="w-full bg-transparent border border-white/10 p-4 text-[11px] font-medium tracking-widest text-zinc-300 focus:outline-none focus:border-[var(--color-silver)] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#0a0a0a]">Open this select size</option>
                      {product.sizes.map((size) => (
                        <option key={size} value={size} className="bg-[#0a0a0a]">
                          {size}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

                <div className="text-zinc-400 text-sm leading-relaxed mb-6 max-w-md font-light">
                  {product.description}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8 border-t border-b border-white/5 py-6">
                  <div>
                    <span className="text-[9px] font-bold tracking-[0.2em] text-zinc-500 uppercase block mb-1">Fabric</span>
                    <span className="text-xs text-[var(--color-bone)]">{product.fabric}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold tracking-[0.2em] text-zinc-500 uppercase block mb-1">Thickness</span>
                    <span className="text-xs text-[var(--color-bone)]">{product.thickness}</span>
                  </div>
                </div>

                <div className="mb-12 p-6 bg-zinc-900/30 border border-white/5 italic">
                  <p className="font-script text-xl text-[var(--color-silver)] lowercase leading-relaxed">
                    "{product.story}"
                  </p>
                </div>

                <motion.a
                  ref={buttonRef}
                  whileHover={{ scale: 1.02, backgroundColor: "#ffffff", color: "#000000" }}
                  whileTap={{ scale: 0.98 }}
                  href={product.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#141414] border border-white/5 text-white text-center py-5 text-[11px] font-bold tracking-[0.4em] uppercase transition-all shadow-2xl mb-8"
                >
                  ADD TO CART
                </motion.a>
                
                <p className="text-[9px] text-center text-zinc-600 italic uppercase tracking-[0.2em] opacity-50">
                  Secure checkout with Shopee
                </p>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
