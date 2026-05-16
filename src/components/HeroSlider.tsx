import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/src/constants";
import { useNavigate } from "react-router-dom";
import { createTimeline } from "animejs";

const STUDIO_TEXT = "liv in mille studio";

function AnimatedStudioText({ slideKey }: { slideKey: number }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const letters = ref.current.querySelectorAll<HTMLElement>(".studio-letter");

    createTimeline({ defaults: { easing: "easeOutExpo", duration: 900 } })
      .add(letters, {
        opacity: [0, 1],
        translateY: ["120%", "0%"],
        delay: (_el: Element, i: number) => 200 + i * 35,
      });
  }, [slideKey]);

  return (
    <p
      ref={ref}
      className="font-script text-xl sm:text-2xl md:text-3xl text-zinc-400 mb-2 lowercase flex flex-wrap"
      style={{ overflow: "hidden" }}
    >
      {STUDIO_TEXT.split("").map((char, i) => (
        <span key={i} className="studio-letter inline-block opacity-0" style={{ display: "inline-block" }}>
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </p>
  );
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      const text = HERO_SLIDES[current].title;
      titleRef.current.innerHTML = text.replace(
        /\S/g,
        "<span class='letter inline-block' style='overflow:hidden;display:inline-block'>$&</span>"
      );

      createTimeline()
        .add(titleRef.current.querySelectorAll(".letter"), {
          translateY: ["110%", "0%"],
          opacity: [0, 1],
          rotateZ: [3, 0],
          easing: "easeOutExpo",
          duration: 1200,
          delay: (_el: Element, i: number) => 300 + 28 * i,
        });
    }
  }, [current]);

  const next = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  const prev = () => setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 0.7, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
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
      <div className="relative z-10 w-full h-full flex flex-col justify-center px-6 sm:px-10 md:px-16">
        <div className="max-w-2xl">
          <AnimatedStudioText slideKey={current} />

          <h2
            ref={titleRef}
            className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 md:mb-10 leading-none uppercase"
            style={{ overflow: "hidden" }}
          >
            {HERO_SLIDES[current].title}
          </h2>

          <motion.button
            key={current + "-btn"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/t-shirts")}
            className="bg-white text-black px-8 md:px-12 py-4 md:py-5 flex items-center gap-3 font-bold text-[10px] md:text-xs tracking-[0.4em] hover:bg-zinc-100 transition-colors uppercase shadow-2xl"
          >
            {HERO_SLIDES[current].cta}
          </motion.button>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-12 md:bottom-16 right-5 md:right-16 z-20 flex gap-3 md:gap-4">
        <button
          onClick={prev}
          className="w-11 h-11 md:w-14 md:h-14 border border-white/10 rounded-full bg-transparent text-white flex items-center justify-center hover:bg-white hover:text-black transition-all active:scale-95 group"
        >
          <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 opacity-50 group-hover:opacity-100" />
        </button>
        <button
          onClick={next}
          className="w-11 h-11 md:w-14 md:h-14 border border-white/10 rounded-full bg-transparent text-white flex items-center justify-center hover:bg-white hover:text-black transition-all active:scale-95 group"
        >
          <ArrowRight className="w-4 h-4 md:w-5 md:h-5 opacity-50 group-hover:opacity-100" />
        </button>
      </div>

      {/* Bottom Credits */}
      <div className="absolute bottom-4 md:bottom-6 w-full px-5 md:px-16 flex justify-between text-[8px] md:text-[9px] text-zinc-600 tracking-widest uppercase">
        <span>© 2026 LIV IN MILLE – TO COOL TO BE CARELESS.</span>
        <div className="hidden sm:flex gap-6">
          <span className="hover:text-white cursor-pointer transition-colors">Instagram</span>
          <span className="hover:text-white cursor-pointer transition-colors">TikTok</span>
        </div>
      </div>
    </div>
  );
}
