import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ColorTheme } from '../types';

interface Props {
  theme: ColorTheme;
  scrollProgress?: number;
}

export default function GeometricBackground({ theme }: Props) {
  const { scrollYProgress } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 30;
      const y = (e.clientY / innerHeight - 0.5) * 30;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Smooth springs for rotation and scale linked to scroll
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const diamondRotation = useTransform(smoothProgress, [0, 1], [0, 180]);
  const innerDiamondRotation = useTransform(smoothProgress, [0, 1], [45, -135]);
  const circleScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.15, 0.95]);
  const geometryOpacity = useTransform(smoothProgress, [0, 0.1, 0.85, 1], [0.75, 0.9, 0.85, 0.6]);

  const getThemeGlow = () => {
    switch (theme) {
      case 'vibrant':
        return 'rgba(236, 72, 153, 0.08)';
      case 'electric':
        return 'rgba(6, 182, 212, 0.08)';
      case 'sunset':
        return 'rgba(249, 115, 22, 0.08)';
      case 'noir':
      default:
        return 'rgba(0, 0, 0, 0.02)';
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" id="geometric-canvas">
      {/* Subtle dynamic ambient background radial tint */}
      <div
        className="absolute inset-0 transition-colors duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${getThemeGlow()} 0%, rgba(231, 230, 226, 0) 70%)`,
        }}
      />

      {/* Subtle paper/film noise texture */}
      <div className="absolute inset-0 bg-noise opacity-40 mix-blend-overlay" />

      {/* Parallax geometry wrapper */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          x: mousePos.x * 0.4,
          y: mousePos.y * 0.4,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 80 }}
      >
        <motion.svg
          className="w-[120vw] h-[120vh] max-w-[1600px] max-h-[1600px] text-black"
          viewBox="0 0 1000 1000"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ opacity: geometryOpacity }}
        >
          {/* Subtle Grid Crosshairs */}
          <line x1="500" y1="50" x2="500" y2="950" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.12" strokeDasharray="3 6" />
          <line x1="50" y1="500" x2="950" y2="500" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.12" strokeDasharray="3 6" />

          {/* Outer Corner Frame Guides */}
          <path d="M 80 120 L 80 80 L 120 80" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
          <path d="M 920 120 L 920 80 L 880 80" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
          <path d="M 80 880 L 80 920 L 120 920" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
          <path d="M 920 880 L 920 920 L 880 920" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />

          {/* Concentric Center Rings */}
          <motion.circle cx="500" cy="500" r="140" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.22" style={{ scale: circleScale }} />
          <motion.circle cx="500" cy="500" r="230" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.18" style={{ scale: circleScale }} />
          <motion.circle cx="500" cy="500" r="340" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.15" strokeDasharray="6 8" />
          <motion.circle cx="500" cy="500" r="440" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.1" />

          {/* Primary Rotated Diamond / Square Group - Exactly matches Agentura video */}
          <motion.g
            style={{
              originX: '500px',
              originY: '500px',
              rotate: diamondRotation,
            }}
          >
            {/* Massive Diamond Outer Frame */}
            <rect
              x="260"
              y="260"
              width="480"
              height="480"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeOpacity="0.32"
              transform="rotate(45 500 500)"
            />

            {/* Inner secondary diamond */}
            <rect
              x="330"
              y="330"
              width="340"
              height="340"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.22"
              transform="rotate(45 500 500)"
            />
          </motion.g>

          {/* Counter-rotating secondary diamond for hypnotic Framer parallax */}
          <motion.g
            style={{
              originX: '500px',
              originY: '500px',
              rotate: innerDiamondRotation,
            }}
          >
            <rect
              x="210"
              y="210"
              width="580"
              height="580"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeOpacity="0.16"
              transform="rotate(0 500 500)"
            />
          </motion.g>

          {/* Precision Center Crosshair Target */}
          <g stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.4">
            <line x1="490" y1="500" x2="510" y2="500" />
            <line x1="500" y1="490" x2="500" y2="510" />
            <circle cx="500" cy="500" r="3" fill="currentColor" fillOpacity="0.4" />
          </g>

          {/* Lateral Geometric Flourishes seen in video */}
          <g stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.22">
            {/* Left side diamond accent */}
            <rect x="50" y="440" width="120" height="120" transform="rotate(45 110 500)" />
            {/* Right side diamond accent */}
            <rect x="830" y="440" width="120" height="120" transform="rotate(45 890 500)" />
          </g>
        </motion.svg>
      </motion.div>
    </div>
  );
}
