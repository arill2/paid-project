import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";
import { createTimeline } from "animejs";

const LOGO_TEXT = "liv in mille";

// Defined outside Navbar so React never treats it as a new type on re-render
function AnimatedLogo() {
  const containerRef = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    if (!containerRef.current || animated.current) return;
    animated.current = true;

    const letters = containerRef.current.querySelectorAll<HTMLElement>(".logo-letter");

    createTimeline({ defaults: { easing: "easeOutElastic(1, 0.45)", duration: 1200 } })
      .add(letters, {
        opacity: [0, 1],
        translateY: [-40, 0],
        rotateZ: [-8, 0],
        filter: ["blur(8px)", "blur(0px)"],
        delay: (_el: Element, i: number) => 400 + i * 60,
      });
  }, []);

  return (
    <span ref={containerRef} className="logo-animated inline-flex relative select-none" style={{ gap: 0 }}>
      {LOGO_TEXT.split("").map((char, i) => (
        <span
          key={i}
          className="logo-letter inline-block opacity-0 relative"
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.transform = "translateY(-3px) scale(1.15)";
            el.style.textShadow = "0 0 20px rgba(255,255,255,0.7), 0 0 40px rgba(255,255,255,0.25)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.transform = "";
            el.style.textShadow = "";
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export default function Navbar() {
  const [isVisible, setIsVisible]   = useState(true);
  const [isTop, setIsTop]           = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsTop(y < 10);
      setIsVisible(!(y > lastScrollY.current && y > 100));
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const close = () => setMobileOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <>
      <style>{`
        @keyframes logo-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        /* Pure CSS shimmer on hover — no React state change */
        .logo-link:hover .logo-h1 {
          background: linear-gradient(
            90deg,
            rgba(255,255,255,0.9) 0%,
            rgba(255,255,255,0.4) 30%,
            rgba(255,255,255,1)   50%,
            rgba(255,255,255,0.4) 70%,
            rgba(255,255,255,0.9) 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: logo-shimmer 1.6s linear infinite;
        }
        .logo-letter {
          display: inline-block;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
                      text-shadow 0.25s ease;
        }
      `}</style>

      <AnimatePresence>
        {isVisible && (
          <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={cn(
              "fixed top-0 left-0 w-full z-50 transition-colors duration-300",
              isTop
                ? "bg-transparent text-zinc-100"
                : "bg-[#0a0a0a]/90 backdrop-blur-md text-zinc-100 border-b border-white/5"
            )}
          >
            {/* ─── Desktop Bar ─── */}
            <div className="hidden md:flex items-center justify-between px-12 py-8 relative">
              {/* Left */}
              <div className="flex items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase">
                <div className="relative group cursor-pointer flex items-center gap-2">
                  <motion.div whileHover={{ y: -2 }} className="flex items-center gap-2">
                    <Link to="/t-shirts" className="hover:text-white transition-colors">SHOP</Link>
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </motion.div>
                  <div className="absolute top-full left-0 pt-4 hidden group-hover:block">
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

              {/* Center Logo */}
              <Link to="/" className="logo-link absolute left-1/2 -translate-x-1/2">
                <motion.h1
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="logo-h1 text-4xl font-logo tracking-normal lowercase leading-none cursor-pointer"
                >
                  <AnimatedLogo />
                </motion.h1>
              </Link>

              {/* Right */}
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
            </div>

            {/* ─── Mobile Bar ─── */}
            <div className="flex md:hidden items-center justify-between px-5 py-4 relative">
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="text-zinc-100 p-1"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link
                to="/"
                className="logo-link absolute left-1/2 -translate-x-1/2"
                onClick={() => setMobileOpen(false)}
              >
                <h1 className="logo-h1 text-2xl font-logo tracking-normal lowercase leading-none">
                  liv in mille
                </h1>
              </Link>

              <div className="flex items-center gap-2 bg-zinc-100 text-black px-3 py-1.5 font-bold cursor-pointer">
                <ShoppingCart className="w-3.5 h-3.5" />
                <span className="text-[11px]">0</span>
              </div>
            </div>

            {/* ─── Mobile Drawer ─── */}
            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  key="mobile-drawer"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: "easeInOut" }}
                  className="md:hidden overflow-hidden bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/5"
                >
                  <nav className="flex flex-col px-6 py-6 gap-1 text-[12px] font-bold tracking-[0.3em] uppercase">
                    {[
                      { to: "/t-shirts", label: "Shop — T-Shirts" },
                      { to: "/lookbook", label: "Lookbook" },
                      { to: "/archive", label: "Archive" },
                      { to: "#", label: "Search" },
                    ].map(({ to, label }) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setMobileOpen(false)}
                        className="opacity-60 hover:opacity-100 active:opacity-100 transition-opacity py-4 border-b border-white/5 last:border-b-0"
                      >
                        {label}
                      </Link>
                    ))}
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
