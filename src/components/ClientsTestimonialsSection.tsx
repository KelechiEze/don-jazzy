import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';
import { ColorTheme } from '../types';

interface Props {
  theme: ColorTheme;
}

export default function ClientsTestimonialsSection({ theme }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = TESTIMONIALS_DATA[activeIndex];

  return (
    <section
      id="clients-section"
      className="relative w-full min-h-screen bg-[#0d0d0d] text-white py-20 sm:py-28 md:py-32 z-20 overflow-hidden flex flex-col justify-between"
    >
      {/* Subtle Ambient Background Glow & Geometric lines overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full text-white" viewBox="0 0 1000 1000" fill="none">
          <circle cx="700" cy="500" r="300" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
          <rect x="500" y="300" width="400" height="400" stroke="currentColor" strokeWidth="0.8" transform="rotate(45 700 500)" />
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto w-full px-6 sm:px-10 md:px-16 relative z-10 flex flex-col justify-between flex-1">
        {/* ================= TOP ROW: OUR PARTNERS & WHAT THEY SAY ================= */}
        <div className="flex items-start justify-between border-b border-white/15 pb-6 mb-12 sm:mb-16 font-mono-hud text-xs sm:text-sm tracking-[0.25em] uppercase text-neutral-400 font-semibold">
          <div>GLOBAL ACCLAIM</div>
          <div>INDUSTRY TESTIMONY</div>
        </div>

        {/* ================= MAIN CONTENT GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start my-auto">
          {/* Left Column: Big Headline */}
          <div className="lg:col-span-4 space-y-6">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-[0.95]"
            >
              BILLIONS OF <br />
              STREAMS
            </motion.h2>

            <p className="font-mono-hud text-xs text-neutral-400 leading-relaxed uppercase tracking-wider max-w-xs hidden sm:block">
              CELEBRATED BY ROLLING STONE, BILLBOARD, UNIVERSAL MUSIC GROUP, AND GENERATIONS OF AFRICAN TALENT.
            </p>
          </div>

          {/* Center Column: Big Active Portrait & Quote underneath */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Active Main Portrait Card */}
            <div className="relative w-full max-w-[420px] aspect-[3/4] bg-neutral-900 overflow-hidden shadow-2xl border border-white/10 group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={activeTestimonial.image}
                    alt={activeTestimonial.author}
                    className="w-full h-full object-cover object-center"
                    style={{
                      filter:
                        theme === 'noir'
                          ? 'grayscale(100%) contrast(120%)'
                          : 'saturate(115%) contrast(108%)',
                    }}
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                </motion.div>
              </AnimatePresence>

              {/* Target Crosshair Box in Center (Exact Agentura UI detail) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-10 h-10 border border-white/40 flex items-center justify-center backdrop-blur-[1px]">
                  <div className="w-1.5 h-1.5 bg-white" />
                </div>
              </div>

              {/* Corner Badge */}
              <div className="absolute top-3 left-3 font-mono-hud text-[10px] text-white/70 bg-black/60 px-2 py-0.5 pointer-events-none">
                0{activeIndex + 1} // {activeTestimonial.company}
              </div>
            </div>

            {/* Testimonial Quote and Author Underneath Main Card */}
            <div className="w-full max-w-[420px] mt-6 min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial.id + '-quote'}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-3 font-mono-hud"
                >
                  <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-300 uppercase tracking-wider font-medium">
                    "{activeTestimonial.quote}"
                  </p>
                  <div className="pt-1">
                    <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-widest block">
                      {activeTestimonial.author}
                    </span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">
                      {activeTestimonial.role} — {activeTestimonial.company}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Thumbnail Selectors as seen in video (00:10 - 00:18) */}
          <div className="lg:col-span-3 flex lg:flex-row flex-wrap gap-4 sm:gap-6 items-center justify-start lg:justify-end">
            {TESTIMONIALS_DATA.map((item, idx) => {
              const isSelected = activeIndex === idx;

              return (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative w-28 sm:w-36 md:w-40 aspect-[3/4] bg-neutral-900 overflow-hidden border cursor-pointer transition-all duration-300 shadow-xl ${
                    isSelected
                      ? 'border-white ring-2 ring-white/30 scale-105'
                      : 'border-white/20 opacity-60 hover:opacity-100 hover:border-white/60'
                  }`}
                  title={`View ${item.author}`}
                >
                  <img
                    src={item.image}
                    alt={item.author}
                    className="w-full h-full object-cover object-center"
                    style={{
                      filter:
                        theme === 'noir'
                          ? 'grayscale(100%) contrast(115%)'
                          : 'saturate(115%) contrast(106%)',
                    }}
                  />
                  <div className="absolute inset-0 bg-black/30 hover:bg-transparent transition-colors" />

                  {/* Target crosshair in miniature */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-5 h-5 border border-white/40 flex items-center justify-center">
                      <div className="w-1 h-1 bg-white" />
                    </div>
                  </div>

                  {/* Active Indicator Label */}
                  {isSelected && (
                    <div className="absolute bottom-2 left-2 right-2 bg-black/80 backdrop-blur-sm text-center py-0.5 font-mono-hud text-[9px] text-white font-bold uppercase">
                      ACTIVE
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* ================= BOTTOM BAR COORDINATES ================= */}
        <div className="pt-8 border-t border-white/10 flex items-center justify-between font-mono-hud text-[11px] text-neutral-500 uppercase tracking-widest">
          <div>LAGOS // LONDON // LOS ANGELES</div>
          <div>MAVIN GLOBAL DISCOGRAPHY INDEX</div>
        </div>
      </div>
    </section>
  );
}
