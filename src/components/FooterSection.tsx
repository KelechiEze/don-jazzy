import { motion } from 'motion/react';
import { Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

interface Props {
  onNavClick: (target: string) => void;
  onOpenProjectSingle: () => void;
  onOpenContact: () => void;
}

export default function FooterSection({ onNavClick, onOpenProjectSingle, onOpenContact }: Props) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'PROJECTS', action: () => onNavClick('selected-works-section') },
    { label: 'PROJECT SINGLE', action: onOpenProjectSingle },
    { label: 'BLOG', action: () => onNavClick('manifesto-section') },
    { label: 'BLOG SINGLE', action: () => onNavClick('manifesto-section') },
    { label: 'CONTACT', action: onOpenContact },
    { label: 'ABOUT US', action: () => onNavClick('leadership-section') },
    { label: '404 PAGE', action: () => alert('404 Preview: Page not found state is mapped.') },
  ];

  return (
    <footer id="footer-section" className="relative w-full bg-[#0a0a0a] text-white pt-20 sm:pt-28 pb-12 z-30 overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-white/10">
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 md:px-16 w-full flex flex-col justify-between min-h-[70vh]">
        {/* ================= TOP HUD ROW ================= */}
        <div className="flex items-start justify-between border-b border-white/15 pb-8 font-mono-hud text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-neutral-400">
          <div>
            WE DON'T JUST MAKE HITS. <br />
            WE MAKE HISTORY.
          </div>
          <div className="text-right">
            AFRICAN SOUND IN <br />
            FRONT OF THE WORLD.
          </div>
        </div>

        {/* ================= GIANT MONOLITHIC DON JAZZY HEADLINE ================= */}
        <div className="my-auto py-12 sm:py-16 text-center select-none overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[11.25vw] sm:text-[13.5vw] leading-[0.8] font-black uppercase tracking-tight text-white/95 hover:text-white transition-colors duration-500"
          >
            DON JAZZY
          </motion.h1>
        </div>

        {/* ================= NAVIGATION LINKS ROW ================= */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-14 py-6 border-b border-white/10 font-mono-hud text-xs sm:text-sm font-bold tracking-[0.25em] uppercase text-neutral-300">
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="hover:text-white hover:underline underline-offset-8 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* ================= SOCIAL ICONS ROW ================= */}
        <div className="flex items-center justify-center gap-8 py-8">
          <a
            href="https://twitter.com/DONJAZZY"
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 border border-white/20 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-all duration-300 hover:scale-110"
            title="Twitter / X (@DONJAZZY)"
          >
            <Twitter className="w-4 h-4" />
          </a>
          <a
            href="https://instagram.com/donjazzy"
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 border border-white/20 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-all duration-300 hover:scale-110"
            title="Instagram (@donjazzy)"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 border border-white/20 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-all duration-300 hover:scale-110"
            title="LinkedIn (Mavin Global)"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        {/* ================= BOTTOM BAR: COPYRIGHT, CRAFTED BY, SCROLL TO TOP ================= */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-hud text-[11px] sm:text-xs text-neutral-500 uppercase tracking-widest">
          <div>© 2026 DON JAZZY // MAVIN GLOBAL. ALL RIGHTS RESERVED.</div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

          <div>
            SUPREME MAVIN DYNASTY — <span className="text-neutral-300 font-bold">AFRICA TO THE WORLD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
