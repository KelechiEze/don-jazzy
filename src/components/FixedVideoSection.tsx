import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ColorTheme } from '../types';

interface Props {
  theme: ColorTheme;
  onReachOut: () => void;
  videoSrc?: string;
}

export default function FixedVideoSection({ theme, onReachOut, videoSrc }: Props) {
  // High-res cinematic editorial dummy asset matching the landscape format
  const dummyImage = 'https://kelechieze.wordpress.com/wp-content/uploads/2026/08/lazzyland2.jpg';

  return (
    <div id="cta-video-section" className="relative w-full h-screen sticky top-0 z-10 overflow-hidden bg-black text-white">
      {/* ================= FIXED BACKGROUND: VIDEO OR CINEMATIC DUMMY ================= */}
      <div className="absolute inset-0 w-full h-full">
        {videoSrc ? (
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            style={{
              filter: theme === 'noir' ? 'grayscale(100%) contrast(120%)' : 'saturate(115%) contrast(110%) brightness(0.85)',
            }}
          />
        ) : (
          <img
            src={dummyImage}
            alt="Agentura Vision Cinematic"
            className="w-full h-full object-cover object-center scale-105"
            style={{
              filter: theme === 'noir' ? 'grayscale(100%) contrast(125%) brightness(0.8)' : 'saturate(120%) contrast(112%) brightness(0.8)',
            }}
          />
        )}

        {/* Ambient Film Grain & Atmospheric Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/60 pointer-events-none" />
      </div>

      {/* ================= 4 CORNER HUD LABELS ================= */}
      <div className="absolute top-8 left-6 sm:left-12 font-mono-hud text-[11px] sm:text-xs font-bold text-white/90 uppercase tracking-[0.2em] pointer-events-none z-20">
        IT'S DON JAZZY AGAIN. <br className="hidden sm:block" />
        SUPREME DYNASTY.
      </div>

      <div className="absolute top-8 right-6 sm:right-12 font-mono-hud text-[11px] sm:text-xs font-bold text-white/90 uppercase tracking-[0.2em] text-right pointer-events-none z-20">
        LAGOS • LONDON <br className="hidden sm:block" />
        LOS ANGELES • GLOBAL.
      </div>

      <div className="absolute bottom-8 left-6 sm:left-12 font-mono-hud text-[11px] sm:text-xs font-bold text-white/80 uppercase tracking-[0.2em] pointer-events-none z-20 hidden md:block">
        EXPORTING AFRICAN EXCELLENCE <br />
        TO THE WORLD.
      </div>

      <div className="absolute bottom-8 right-6 sm:right-12 font-mono-hud text-[11px] sm:text-xs font-bold text-white/80 uppercase tracking-[0.2em] text-right pointer-events-none z-20 hidden md:block">
        MAVIN GLOBAL EMPIRE <br />
        SINCE 2012.
      </div>

      {/* ================= CENTER / LEFT HERO ACTION CALLOUT ================= */}
      <div className="relative z-20 w-full h-full max-w-[1400px] mx-auto px-6 sm:px-12 flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-6 sm:space-y-8"
        >
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.95] drop-shadow-2xl">
            READY TO CREATE <br />
            SOUNDS THAT <br />
            ECHO FOREVER?
          </h2>

          <div className="pt-2">
            <button
              id="reach-out-btn"
              onClick={onReachOut}
              className="bg-white text-black hover:bg-black hover:text-white border border-white px-6 sm:px-8 py-3.5 sm:py-4 font-mono-hud text-xs sm:text-sm font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-6 shadow-[0_15px_35px_rgba(0,0,0,0.5)] cursor-pointer active:scale-95 group"
            >
              <span>CONNECT WITH DON JAZZY</span>
              <div className="w-5 h-5 border border-current flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
