import { motion } from 'motion/react';
import { SERVICES_DATA } from '../data/portfolioData';
import { ColorTheme } from '../types';

interface Props {
  theme: ColorTheme;
}

export default function StickyServicesSection({ theme }: Props) {
  return (
    <section id="services-section" className="relative w-full z-20">
      {/* 
        Sticky Card Stacking Architecture:
        Each card is sticky top-0 h-screen w-full.
        As the user scrolls, each subsequent card slides smoothly over the previous one.
      */}
      <div className="relative w-full">
        {SERVICES_DATA.map((service, index) => {
          return (
            <div
              key={service.id}
              className="sticky top-0 w-full h-screen overflow-hidden bg-neutral-950 flex items-center justify-center shadow-2xl"
              style={{ zIndex: 10 + index }}
            >
              {/* Full Width Edge-to-Edge Image (From left to right across 100vw) */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center"
                  style={{
                    filter:
                      theme === 'noir'
                        ? 'grayscale(100%) contrast(118%)'
                        : 'saturate(115%) contrast(106%) brightness(0.95)',
                  }}
                />
                {/* Subtle contrast grading overlay */}
                <div className="absolute inset-0 bg-black/15 pointer-events-none" />
              </div>

              {/* 
                Center Solid White Full-Width Editorial Bar
                (Matches exact layout in video 00:01 - 00:08)
              */}
              <div className="relative z-20 w-full px-4 sm:px-8 md:px-12 pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full bg-[#fdfdfc] text-[#111111] py-8 sm:py-10 md:py-12 px-6 sm:px-10 md:px-16 shadow-[0_20px_50px_rgba(0,0,0,0.4)] border-y border-black/10 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  {/* Left Side: Number & Subtitle */}
                  <div className="flex flex-col gap-2 max-w-[500px]">
                    <span className="font-mono-hud text-xs sm:text-sm font-bold text-neutral-500 tracking-wider">
                      {service.number}
                    </span>
                    <p className="font-mono-hud text-xs sm:text-sm md:text-base font-bold tracking-wider uppercase text-neutral-900 leading-snug">
                      {service.subline}
                    </p>
                  </div>

                  {/* Right Side: Category & Big Bold Title */}
                  <div className="flex flex-col md:items-end text-left md:text-right">
                    <span className="font-mono-hud text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-neutral-500 mb-1">
                      {service.category}
                    </span>
                    <h3 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-neutral-950">
                      {service.title}
                    </h3>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Subtle Coordinates Index */}
              <div className="absolute bottom-6 right-6 sm:right-12 z-20 font-mono-hud text-[10px] sm:text-xs text-white/80 bg-black/50 backdrop-blur-sm px-3 py-1 uppercase tracking-widest pointer-events-none">
                SECTION {service.number} // 03
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
