import { motion } from 'motion/react';
import { MANIFESTO_LINES } from '../data/portfolioData';

export default function ManifestoMarquee() {
  return (
    <section id="manifesto-section" className="relative w-full py-16 sm:py-24 z-20 overflow-hidden">
      {/* ================= INFINITE MARQUEE TICKER ================= */}
      <div className="w-full border-y border-black/20 bg-black text-white py-5 sm:py-6 overflow-hidden select-none shadow-2xl">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          className="flex whitespace-nowrap gap-12 font-display text-xl sm:text-3xl font-black uppercase tracking-wider"
        >
          {[...MANIFESTO_LINES, ...MANIFESTO_LINES, ...MANIFESTO_LINES].map((line, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span>{line}</span>
              <span className="text-amber-400">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
