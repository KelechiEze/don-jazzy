import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, Clock, Globe, Mail, Sparkles } from 'lucide-react';
import { ColorTheme } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  theme: ColorTheme;
}

export default function MenuDrawer({ isOpen, onClose, onNavigate, theme }: Props) {
  const [timeLagos, setTimeLagos] = useState('');
  const [timeLondon, setTimeLondon] = useState('');
  const [timeLA, setTimeLA] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setTimeLagos(now.toLocaleTimeString('en-US', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setTimeLondon(now.toLocaleTimeString('en-US', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setTimeLA(now.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('executive@mavinrecords.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const navLinks = [
    { label: 'HISTORIC CATALOG & WORKS', id: 'selected-works-section', number: '01' },
    { label: 'SONIC ARCHITECTURE & A&R', id: 'services-section', number: '02' },
    { label: 'GLOBAL ACCLAIM & PARTNERS', id: 'clients-section', number: '03' },
    { label: 'THE MAVIN CREED & MANIFESTO', id: 'manifesto-section', number: '04' },
    { label: 'DON JAZZY & EXECUTIVE LEADERSHIP', id: 'leadership-section', number: '05' },
    { label: 'GLOBAL COMMISSIONS & CONTACT', id: 'cta-video-section', number: '06' },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/90 backdrop-blur-2xl flex flex-col justify-between text-white p-6 sm:p-12 md:p-16">
        {/* Top Header inside Menu */}
        <div className="flex items-center justify-between border-b border-white/15 pb-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
              MAVIN // DON JAZZY
            </span>
            <span className="font-mono-hud text-[11px] text-neutral-400 uppercase tracking-widest hidden sm:inline">
              SUPREME MAVIN DYNASTY
            </span>
          </div>

          <button
            id="close-menu-btn"
            onClick={onClose}
            className="p-3 border border-white/30 bg-white/10 hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg active:scale-95"
            aria-label="Close Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Center Big Typography Navigation Links */}
        <div className="py-8 my-auto max-w-4xl">
          <ul className="space-y-4 sm:space-y-6">
            {navLinks.map((link) => (
              <motion.li
                key={link.id}
                whileHover={{ x: 12 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  onClick={() => {
                    onNavigate(link.id);
                    onClose();
                  }}
                  className="group flex items-baseline gap-4 sm:gap-6 text-left cursor-pointer"
                >
                  <span className="font-mono-hud text-xs sm:text-sm text-neutral-500 font-bold tracking-widest group-hover:text-amber-400 transition-colors">
                    {link.number}
                  </span>
                  <span className="font-display text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white/90 group-hover:text-white transition-all">
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-5 h-5 sm:w-8 sm:h-8 opacity-0 group-hover:opacity-100 text-amber-400 transition-opacity transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Footer: Live Studio Clocks & Contact */}
        <div className="pt-6 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-6 font-mono-hud text-xs">
          {/* Live Studio Times */}
          <div className="flex flex-col gap-1.5">
            <span className="text-neutral-400 uppercase tracking-wider font-semibold">
              GLOBAL HQ TIMEZONES
            </span>
            <div className="text-neutral-300 flex flex-wrap gap-4">
              <span>LAGOS: {timeLagos || '12:00:00'}</span>
              <span>LONDON: {timeLondon || '11:00:00'}</span>
              <span>LA: {timeLA || '03:00:00'}</span>
            </div>
          </div>

          {/* Email Commission Link */}
          <div className="flex flex-col gap-1.5">
            <span className="text-neutral-400 uppercase tracking-wider font-semibold">
              EXECUTIVE CONTACT & BOOKINGS
            </span>
            <button
              onClick={handleCopyEmail}
              className="text-white hover:text-amber-400 flex items-center gap-2 text-left cursor-pointer transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>executive@mavinrecords.com</span>
              <span className="text-[10px] text-amber-400 bg-amber-950/80 px-1.5 py-0.5 border border-amber-800/60">
                {copiedEmail ? 'COPIED!' : 'CLICK TO COPY'}
              </span>
            </button>
          </div>

          {/* Socials / Coordinates */}
          <div className="flex items-center md:justify-end gap-6 text-neutral-400">
            <a href="https://instagram.com/donjazzy" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              INSTAGRAM
            </a>
            <a href="https://twitter.com/DONJAZZY" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              X / TWITTER
            </a>
            <a href="https://mavinrecords.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              MAVIN GLOBAL
            </a>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}
