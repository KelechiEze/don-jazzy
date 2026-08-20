import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ColorTheme } from '../types';
import { Sparkles, Palette, Volume2, VolumeX } from 'lucide-react';

interface Props {
  activeSection: 'hero' | 'works' | 'services' | 'clients' | 'manifesto' | 'leadership' | 'cta';
  onOpenMenu: () => void;
  theme: ColorTheme;
  onToggleTheme: () => void;
  isAudioOn: boolean;
  onToggleAudio: () => void;
}

export default function FloatingHUD({
  activeSection,
  onOpenMenu,
  theme,
  onToggleTheme,
  isAudioOn,
  onToggleAudio,
}: Props) {
  const [copied, setCopied] = useState(false);

  // Dynamic text mapping according to scroll position
  const getTopLeftText = () => {
    switch (activeSection) {
      case 'works':
        return 'HISTORIC CATALOG\n& GLOBAL DISCOGRAPHY';
      case 'services':
        return 'SONIC ARCHITECTURE\n& TALENT INCUBATION';
      case 'clients':
        return 'GLOBAL ACCLAIM\n& INDUSTRY ACCREDITATION';
      case 'manifesto':
        return 'THE MAVIN CREED\n& SOUND PHILOSOPHY';
      case 'leadership':
        return "IT'S DON JAZZY AGAIN.\nEXECUTIVE VISION.";
      case 'cta':
        return 'EVERY HIT RECORD\nSTARTS WITH A VISION.';
      case 'hero':
      default:
        return 'THE SUPREME ARCHITECT\nOF MODERN AFROBEATS.';
    }
  };

  const getTopRightText = () => {
    switch (activeSection) {
      case 'works':
        return 'OVER 2 DECADES OF\nUNCONTESTED HITS.';
      case 'services':
        return 'DEVELOPING ICONS\nTHAT DEFY TIME.';
      case 'clients':
        return 'WHAT THE WORLD SAYS\nABOUT DON JAZZY.';
      case 'manifesto':
        return 'NOTHING MADE\nWITHOUT PURPOSE.';
      case 'leadership':
        return 'THE NEXT SUPERSTAR\nSTARTS WITH ONE\nDISCOVERY.';
      case 'cta':
        return 'LAGOS • LONDON\nLOS ANGELES • GLOBAL.';
      case 'hero':
      default:
        return 'CRAFTING AN EMPIRE\nTHAT OUTLIVES\nGENERATIONS.';
    }
  };

  const getBottomLeftText = () => {
    switch (activeSection) {
      case 'works':
        return 'A LEGACY OF\nSTADIUM ANTHEMS.';
      case 'services':
        return 'DISCIPLINES GROUNDED\nIN SONIC MASTERY.';
      case 'clients':
        return 'BILLIONS OF STREAMS\nWORLDWIDE.';
      case 'manifesto':
        return 'AFRICAN GENIUS MEETS\nGLOBAL EXECUTION.';
      case 'leadership':
        return 'MAVIN GLOBAL EMPIRE\nEST. 2012.';
      case 'cta':
        return 'ONE BEAT CAN\nCHANGE THE WORLD.';
      case 'hero':
      default:
        return "WE DON'T JUST MAKE HITS.\nWE MAKE HISTORY.";
    }
  };

  const getBottomRightText = () => {
    switch (activeSection) {
      case 'works':
        return 'RHYTHM FIRST.\nVIBE ALWAYS.\nLEGACY FOREVER.';
      case 'services':
        return 'INCUBATING THE\nNEXT GENERATION.';
      case 'clients':
        return 'UNIVERSAL PARTNERSHIP\n& GLOBAL REACH.';
      case 'manifesto':
        return 'DON JAZZY // MAVIN\nAFRICA TO THE WORLD.';
      case 'leadership':
        return 'ROLLING STONE ICON\n& TITAN.';
      case 'cta':
        return 'SUPREME DYNASTY.\nCONNECT TODAY.';
      case 'hero':
      default:
        return 'THEN WE PUT\nTHE CULTURE IN FRONT\nOF THE WORLD.';
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-40 select-none text-[#111111] font-mono-hud text-[11px] sm:text-[12px] tracking-wider leading-[1.35]">
      {/* ================= TOP CENTER PILL NAVBAR ================= */}
      <div className="absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 pointer-events-auto z-50">
        <motion.button
          id="nav-pill-button"
          onClick={onOpenMenu}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="bg-[#0e0e0e] text-white px-6 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-10 sm:gap-14 shadow-2xl transition-all duration-300 border border-white/10 hover:border-white/30 group cursor-pointer"
        >
          {/* Don Jazzy / Mavin Mark */}
          <div className="flex items-center gap-2">
            <span className="font-display text-xl sm:text-2xl font-black tracking-tighter uppercase text-white group-hover:text-amber-300 transition-colors">
              MAVIN
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse ml-0.5" />
          </div>

          {/* Minimal 2-Line Hamburger Menu Icon */}
          <div className="flex flex-col gap-1.5 w-6 sm:w-7 items-end justify-center py-1">
            <span className="w-full h-[2px] bg-white transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="w-4/5 h-[2px] bg-white transition-transform duration-300 group-hover:w-full" />
          </div>
        </motion.button>
      </div>

      {/* ================= TOP LEFT HUD TEXT ================= */}
      <div className="absolute top-6 sm:top-8 left-6 sm:left-10 max-w-[240px] pointer-events-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={getTopLeftText()}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3 }}
            className="font-mono-hud uppercase text-neutral-800 font-semibold whitespace-pre-line"
          >
            {getTopLeftText()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ================= TOP RIGHT HUD TEXT ================= */}
      <div className="absolute top-6 sm:top-8 right-6 sm:right-10 text-right max-w-[260px] pointer-events-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={getTopRightText()}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3 }}
            className="font-mono-hud uppercase text-neutral-800 font-semibold whitespace-pre-line"
          >
            {getTopRightText()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ================= BOTTOM LEFT MOTTO ================= */}
      <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-10 flex flex-col gap-4 pointer-events-auto max-w-[280px]">
        {/* Dynamic bottom left motto */}
        <AnimatePresence mode="wait">
          <motion.div
            key={getBottomLeftText()}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="font-mono-hud uppercase text-neutral-700 font-medium text-[10px] sm:text-[11px] whitespace-pre-line"
          >
            {getBottomLeftText()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ================= BOTTOM RIGHT CONTROLS ================= */}
      <div className="absolute bottom-6 sm:bottom-8 right-6 sm:right-10 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Dynamic bottom right motto */}
        <AnimatePresence mode="wait">
          <motion.div
            key={getBottomRightText()}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="font-mono-hud uppercase text-neutral-700 font-medium text-[10px] sm:text-[11px] text-right whitespace-pre-line hidden sm:block"
          >
            {getBottomRightText()}
          </motion.div>
        </AnimatePresence>

        {/* Theme & Controls Floating Bar */}
        <div className="flex items-center gap-2">
          {/* Color Palette Switcher */}
          <button
            id="theme-toggle-btn"
            onClick={onToggleTheme}
            title={`Active Theme: ${theme.toUpperCase()} (Click to toggle)`}
            className="bg-white/90 backdrop-blur-md text-black hover:bg-black hover:text-white px-3 py-1.5 text-[10px] sm:text-[11px] font-mono-hud font-semibold uppercase border border-neutral-300 shadow-sm flex items-center gap-1.5 transition-all cursor-pointer rounded-none"
          >
            <Palette className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">THEME:</span>
            <span className="text-pink-600 font-bold">{theme}</span>
          </button>

          {/* Sound / Ambient Toggle */}
          <button
            id="sound-toggle-btn"
            onClick={onToggleAudio}
            title={isAudioOn ? 'Mute ambient sound' : 'Play sensory audio'}
            className="bg-white/90 backdrop-blur-md text-black hover:bg-black hover:text-white p-2 text-[10px] font-mono-hud border border-neutral-300 shadow-sm flex items-center justify-center transition-all cursor-pointer"
          >
            {isAudioOn ? <Volume2 className="w-3.5 h-3.5 text-emerald-500" /> : <VolumeX className="w-3.5 h-3.5 text-neutral-400" />}
          </button>
        </div>
      </div>
    </div>
  );
}
