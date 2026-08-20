import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Calendar, Sparkles } from 'lucide-react';
import { ColorTheme } from '../types';

interface Props {
  theme: ColorTheme;
  onBookCall: () => void;
}

export default function LeadershipSection({ theme, onBookCall }: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    <section id="leadership-section" className="relative w-full min-h-screen bg-[#e8e7e3] text-[#111111] py-20 sm:py-28 z-20 overflow-hidden flex items-center">
      <div className="max-w-[1400px] mx-auto w-full px-6 sm:px-10 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Left Column: Full-Height Flowing Gown Editorial Portrait (Exact match to video 00:00 - 00:02) */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[380px] aspect-[9/16] sm:aspect-[3/5] bg-neutral-900 overflow-hidden shadow-2xl group border border-black/10"
            >
              <img
                src="https://kelechieze.wordpress.com/wp-content/uploads/2026/08/jazzy1.jpg"
                alt="Don Jazzy Editorial"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                style={{
                  filter: theme === 'noir' ? 'grayscale(100%) contrast(118%)' : 'saturate(115%) contrast(106%)',
                }}
              />
              <div className="absolute inset-0 bg-black/15" />
            </motion.div>
          </div>

          {/* Center Column: Sofia Varen Portrait Card */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="w-full max-w-[340px] space-y-4"
            >
              {/* Image Frame */}
              <div className="relative w-full aspect-[4/5] bg-neutral-900 overflow-hidden shadow-2xl border border-black/10 group">
                <img
                  src="https://kelechieze.wordpress.com/wp-content/uploads/2026/08/jazzy4.jpg"
                  alt="Don Jazzy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  style={{
                    filter: theme === 'noir' ? 'grayscale(100%) contrast(115%)' : 'saturate(115%) contrast(106%)',
                  }}
                />
                {/* Target Center icon */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-8 h-8 border border-white/40 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white" />
                  </div>
                </div>
              </div>

              {/* Title Accreditation */}
              <div className="space-y-1">
                <h4 className="font-mono-hud text-base sm:text-lg font-black uppercase text-neutral-950 tracking-wider">
                  DON JAZZY
                </h4>
                <p className="font-mono-hud text-xs text-neutral-600 uppercase tracking-widest font-semibold">
                  MAVIN GLOBAL — FOUNDER & CEO
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Statement & Call to Action */}
          <div className="lg:col-span-4 space-y-8 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <h3 className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-neutral-950 leading-[0.95]">
                WE DON'T CHASE CULTURE. WE ENGINEER IT.
              </h3>

              <p className="font-mono-hud text-xs sm:text-sm text-neutral-700 leading-relaxed uppercase tracking-wider">
                OVER TWO DECADES OF SHAPING GLOBAL SOUND, DISCOVERING GENERATIONAL SUPERSTARS, AND BUILDING AFRICA'S GREATEST MUSIC EMPIRE.
              </p>

              {/* Book an Executive Session / Connect Button */}
              <button
                id="book-tour-btn"
                onClick={onBookCall}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="bg-black text-white hover:bg-white hover:text-black border border-black px-6 py-4 font-mono-hud text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-between gap-6 shadow-xl cursor-pointer active:scale-95 group w-full sm:w-auto"
              >
                <span>CONNECT WITH MAVIN GLOBAL</span>
                <div className="w-5 h-5 border border-current flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
