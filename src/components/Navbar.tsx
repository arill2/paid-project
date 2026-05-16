import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart, Globe, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";
import { animate } from "animejs";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isTop, setIsTop] = useState(true);
  const logoRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Logo entrance animation with anime.js
    if (logoRef.current) {
      animate(logoRef.current, {
        opacity: [0, 1],
        translateY: [-20, 0],
        rotateX: [90, 0],
        duration: 2000,
        easing: "easeOutElastic(1, .5)",
        delay: 500
      });
    }

    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        setIsTop(true);
      } else {
        setIsTop(false);
      }

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Hide on scroll down
      } else {
        setIsVisible(true); // Show on scroll up
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={cn(
            "fixed top-0 left-0 w-full z-50 transition-colors duration-300 px-12 py-8 flex items-center justify-between",
            isTop ? "bg-transparent text-zinc-100" : "bg-[#0a0a0a]/80 backdrop-blur-md text-zinc-100 border-b border-white/5"
          )}
        >
          {/* Left Section */}
          <div className="flex items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase">
            <div className="relative group cursor-pointer flex items-center gap-2">
              <motion.div
                whileHover={{ y: -2 }}
                className="flex items-center gap-2"
              >
                <Link to="/t-shirts" className="hover:text-white transition-colors">SHOP</Link>
                <ChevronDown className="w-3 h-3 opacity-50" />
              </motion.div>
              <div className="absolute top-full left-0 pt-4 hidden group-hover:block translate-y-1">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-zinc-900 border border-white/10 text-zinc-100 py-4 px-6 w-48 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                >
                  <Link to="/t-shirts" className="block hover:opacity-100 opacity-60 transition-opacity">T-SHIRTS</Link>
                </motion.div>
              </div>
            </div>
            <motion.div whileHover={{ y: -2 }}>
              <Link to="/lookbook" className="opacity-40 hover:opacity-100 transition-opacity">LOOKBOOK</Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }}>
              <Link to="/archive" className="opacity-40 hover:opacity-100 transition-opacity">ARCHIVE</Link>
            </motion.div>
          </div>

          {/* Logo Center */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <motion.h1 
              ref={logoRef}
              whileHover={{ scale: 1.05 }}
              className="text-4xl font-logo tracking-normal lowercase leading-none"
            >
              liv in mille
            </motion.h1>
          </Link>

          {/* Right Section */}
          <div className="flex items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase">
            <motion.div whileHover={{ y: -2 }}>
              <Link to="#" className="opacity-40 hover:opacity-100 transition-opacity">SEARCH</Link>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-zinc-100 text-black px-4 py-1.5 font-bold cursor-pointer hover:bg-zinc-300 transition-colors"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>0</span>
            </motion.div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
