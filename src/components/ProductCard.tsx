import { useState } from "react";
import { Link } from "react-router-dom";
import { Product } from "@/src/constants";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        <motion.div 
          layoutId={`image-${product.id}`}
          className="relative aspect-square bg-[#0a0a0a] overflow-hidden border border-white/5"
        >
          {/* Image Container with Hover Swap */}
          <div className="w-full h-full relative">
            <img
              src={product.frontImage}
              alt={product.name}
              className={cn(
                "absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out",
                isHovered && product.backImage ? "opacity-0" : "opacity-100"
              )}
            />
            {product.backImage && (
              <img
                src={product.backImage}
                alt={product.name + " back"}
                className={cn(
                  "absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out",
                  isHovered ? "opacity-100" : "opacity-0"
                )}
              />
            )}
          </div>
          
          {/* Overlay Tag */}
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
            <span className="text-[9px] font-bold tracking-[0.4em] text-white bg-black/60 px-4 py-2 backdrop-blur-sm border border-white/10 uppercase">
              View Product
            </span>
          </div>
        </motion.div>

        <div className="mt-8 text-center">
          <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-100 group-hover:text-zinc-400 transition-colors">
            {product.name}
          </h3>
          <p className="text-[10px] text-zinc-500 mt-2 tracking-widest uppercase font-medium">
            IDR {product.price.toLocaleString("id-ID")}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
