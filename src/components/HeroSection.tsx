import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HERO_DATA } from '../data/portfolioData';
import { ColorTheme } from '../types';

interface Props {
  theme: ColorTheme;
  onExplore: () => void;
}

export default function HeroSection({ theme, onExplore }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Precise scroll transformations replicating the video
  const heroScale = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.85, 0.7]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.8, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 0.7]);
  const textLetterSpacing = useTransform(scrollYProgress, [0, 1], ['0.08em', '0.25em']);
  const diamondMaskScale = useTransform(scrollYProgress, [0, 0.4, 0.9], [0, 0.5, 1]);

  const getImageSrc = () => {
    switch (theme) {
      case 'vibrant':
        return 'https://kelechieze.wordpress.com/wp-content/uploads/2026/08/jazzy1.jpg';
      case 'electric':
        return 'https://kelechieze.wordpress.com/wp-content/uploads/2026/08/50005d0c6d4b757407b66ce86226400b.jpg';
      case 'sunset':
        return 'https://kelechieze.wordpress.com/wp-content/uploads/2026/08/jazzy2.jpg';
      case 'noir':
      default:
        return 'https://kelechieze.wordpress.com/wp-content/uploads/2026/08/i-love-these-recent-pictures-of-40donjazzy-with-the-rollingstone_speaks-elegance-power-and-long-legacy_.jpeg';
    }
  };

  return (
    <section
      ref={containerRef}
      id="hero-section"
      className="relative min-h-[100vh] w-full flex items-center justify-center pt-16 pb-24 overflow-hidden"
    >
      {/* Centered Editorial Frame Container */}
      <motion.div
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative z-10 w-[86vw] sm:w-[480px] md:w-[540px] lg:w-[600px] aspect-[4/5] sm:aspect-[3/4] flex items-center justify-center group cursor-pointer"
        onClick={onExplore}
      >
        {/* Diamond frame overlay that emerges during scroll (matches 00:09-00:10) */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center"
          style={{ scale: diamondMaskScale }}
        >
          <div className="w-[110%] h-[110%] border border-black/30 rotate-45 transition-transform duration-500" />
        </motion.div>

        {/* Hero Portrait Image */}
        <div className="relative w-full h-full overflow-hidden bg-neutral-900 shadow-2xl">
          <motion.img
            src={getImageSrc()}
            alt="Agentura Haute Editorial"
            className="w-full h-full object-cover object-center transform transition-transform duration-1000 ease-out group-hover:scale-105"
            style={{
              filter: theme === 'noir' ? 'grayscale(100%) contrast(115%)' : 'saturate(115%) contrast(108%)',
            }}
          />

          {/* Subtle vignette and gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30 mix-blend-multiply" />

          {/* Geometric Target Box Center icon (⌑) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 border border-white/40 flex items-center justify-center backdrop-blur-[2px] transition-all duration-300 group-hover:scale-125 group-hover:border-white">
              <div className="w-1.5 h-1.5 bg-white rounded-none" />
            </div>
          </div>
        </div>

        {/* DON JAZZY Big Center Typography Overlay */}
        <motion.div
          style={{ scale: textScale }}
          className="absolute z-30 inset-0 flex flex-col items-center justify-center pointer-events-none px-4 text-center"
        >
          <motion.h1
            style={{ letterSpacing: textLetterSpacing }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)] select-none"
          >
            DON JAZZY
          </motion.h1>

          <span className="font-mono-hud text-[10px] sm:text-xs text-white/90 tracking-[0.3em] uppercase mt-2 drop-shadow-md font-bold">
            LAGOS // LONDON // WORLDWIDE
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
