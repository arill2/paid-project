import Navbar from "@/src/components/Navbar";

export default function LookbookPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100">
      <Navbar />

      <div className="pt-28 md:pt-48 pb-12 md:pb-24 px-5 sm:px-8 md:px-12 border-b border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <span className="text-[10px] font-bold tracking-[0.5em] text-zinc-500 mb-4 md:mb-6 uppercase">Season 01</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-3 md:mb-4">LOOKBOOK</h1>
          <p className="font-script text-xl md:text-2xl text-[var(--color-silver)] lowercase max-w-xs sm:max-w-sm md:max-w-lg">
            a visual journey through our latest collection, capturing the essence of minimalist streetwear.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-12 md:py-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-12">
          <div className="aspect-[3/4] bg-zinc-900 border border-white/5 overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800"
              alt="Lookbook 1"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
            />
          </div>
          <div className="aspect-[3/4] bg-zinc-900 border border-white/5 overflow-hidden group sm:mt-16 md:mt-24">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c028c?q=80&w=800"
              alt="Lookbook 2"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
            />
          </div>
          <div className="aspect-[3/4] bg-zinc-900 border border-white/5 overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800"
              alt="Lookbook 3"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
            />
          </div>
          <div className="aspect-[3/4] bg-zinc-900 border border-white/5 overflow-hidden group sm:mt-16 md:mt-24">
            <img
              src="https://images.unsplash.com/photo-1492447105260-2e947425b5cc?q=80&w=800"
              alt="Lookbook 4"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
