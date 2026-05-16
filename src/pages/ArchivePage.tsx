import Navbar from "@/src/components/Navbar";

export default function ArchivePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100">
      <Navbar />

      <div className="pt-28 md:pt-48 pb-12 md:pb-24 px-5 sm:px-8 md:px-12 border-b border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <span className="text-[10px] font-bold tracking-[0.5em] text-zinc-500 mb-4 md:mb-6 uppercase">Past Collections</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-3 md:mb-4">ARCHIVE</h1>
          <p className="font-script text-xl md:text-2xl text-[var(--color-silver)] lowercase max-w-xs sm:max-w-sm md:max-w-lg">
            a curated selection of our past pieces. gone but never forgotten.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-12 md:py-32">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="group cursor-not-allowed">
              <div className="aspect-square bg-zinc-900 border border-white/5 overflow-hidden relative">
                <img
                  src={`https://images.unsplash.com/photo-${1500000000000 + item * 100000}?q=80&w=600`}
                  alt={`Archive Item ${item}`}
                  className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                  <span className="text-[10px] md:text-[11px] font-bold tracking-widest text-zinc-400 uppercase border border-white/10 px-3 md:px-4 py-2">
                    Sold Out
                  </span>
                </div>
              </div>
              <div className="mt-4 md:mt-6 text-center">
                <h3 className="text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500">
                  Archive Piece {item}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
