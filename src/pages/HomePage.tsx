import HeroSlider from "@/src/components/HeroSlider";
import Navbar from "@/src/components/Navbar";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const testimonialItemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!testimonialsRef.current) return;

    gsap.fromTo(
      testimonialsRef.current.querySelector(".section-title"),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: testimonialsRef.current,
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      testimonialItemsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: testimonialsRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  return (
    <main className="relative bg-black min-h-screen">
      <Navbar />
      <HeroSlider />

      {/* Testimonials */}
      <section ref={testimonialsRef} className="py-16 md:py-32 px-5 sm:px-8 md:px-12 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-widest uppercase text-center mb-12 md:mb-24">
            Voices of <span className="text-[var(--color-silver)]">Livinmille</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
            {[
              {
                text: "The boxy fit is absolutely perfect. You can feel the weight of the cotton, and the design tells a story.",
                author: "ALEX M.",
                role: "Streetwear Enthusiast",
              },
              {
                text: "A true masterpiece of minimalist design. The attention to detail from the collar to the hem is unmatched.",
                author: "SARAH K.",
                role: "Fashion Creator",
              },
              {
                text: "Livinmille understands what modern luxury streetwear should feel like. The thickness is just right for layering.",
                author: "DAVID R.",
                role: "Style Consultant",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                ref={(el) => (testimonialItemsRef.current[index] = el)}
                className="bg-zinc-900/40 p-7 md:p-10 border border-white/5 hover:border-[var(--color-silver)]/30 transition-colors duration-500 flex flex-col justify-between"
              >
                <p className="text-zinc-300 font-medium leading-relaxed mb-6 md:mb-8 italic text-sm md:text-base">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="text-white font-bold tracking-widest uppercase text-sm mb-1">
                    {testimonial.author}
                  </p>
                  <p className="text-zinc-500 font-medium text-xs uppercase tracking-widest">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-5 sm:px-8 md:px-12 py-8 md:py-10 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.3em] text-zinc-600 gap-4 md:gap-6">
          <div>&copy; 2026 LIV IN MILLE STUDIO</div>
          <div className="flex gap-6 md:gap-8">
            <span className="hover:text-white cursor-pointer transition-colors">Shipping</span>
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
