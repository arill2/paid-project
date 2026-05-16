import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, ShoppingCart } from "lucide-react";
import { HERO_SLIDES } from "@/src/constants";
import { useNavigate } from "react-router-dom";
import { createTimeline } from "animejs";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      // Clear previous spans if any
      const text = HERO_SLIDES[current].title;
      titleRef.current.innerHTML = text.replace(/\S/g, "<span class='letter inline-block'>$&</span>");

      createTimeline()
        .add(titleRef.current.querySelectorAll('.letter'), {
          translateY: [100, 0],
          opacity: [0, 1],
          easing: "easeOutExpo",
          duration: 1400,
          delay: (el: any, i: number) => 300 + 30 * i
        });
    }
  }, [current]);

  const next = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  const prev = () => setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={HERO_SLIDES[current].image}
            alt={HERO_SLIDES[current].title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center px-16">
        <motion.div
          key={current + "-text"}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl"
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-script text-3xl text-zinc-400 mb-2 lowercase"
          >
            liv in mille studio
          </motion.p>
          <h2 
            ref={titleRef}
            className="text-white text-8xl font-black tracking-tighter mb-10 leading-none uppercase overflow-hidden"
          >
            {HERO_SLIDES[current].title}
          </h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/t-shirts")}
            className="bg-white text-black px-12 py-5 flex items-center gap-3 font-bold text-xs tracking-[0.4em] hover:bg-zinc-100 transition-colors uppercase shadow-2xl"
          >
            {HERO_SLIDES[current].cta}
          </motion.button>
        </motion.div>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute bottom-16 right-16 z-20 flex gap-4">
        <button
          onClick={prev}
          className="w-14 h-14 border border-white/10 rounded-full bg-transparent text-white flex items-center justify-center hover:bg-white hover:text-black transition-all active:scale-95 group"
        >
          <ArrowLeft className="w-5 h-5 opacity-50 group-hover:opacity-100" />
        </button>
        <button
          onClick={next}
          className="w-14 h-14 border border-white/10 rounded-full bg-transparent text-white flex items-center justify-center hover:bg-white hover:text-black transition-all active:scale-95 group"
        >
          <ArrowRight className="w-5 h-5 opacity-50 group-hover:opacity-100" />
        </button>
      </div>

      {/* Bottom Footer Credits (Matches Ref) */}
      <div className="absolute bottom-6 w-full px-16 flex justify-between text-[9px] text-zinc-600 tracking-widest uppercase">
        <span>© 2026 LIV IN MILLE – TO COOL TO BE CARELESS.</span>
        <div className="flex gap-6">
          <span className="hover:text-white cursor-pointer transition-colors">Instagram</span>
          <span className="hover:text-white cursor-pointer transition-colors">TikTok</span>
        </div>
      </div>
    </div>
  );
}
