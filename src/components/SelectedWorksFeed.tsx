import { useState } from 'react';
import { motion } from 'motion/react';
import { Project, ColorTheme } from '../types';
import { ArrowUpRight, Plus, Eye } from 'lucide-react';

interface Props {
  projects: Project[];
  theme: ColorTheme;
  onSelectProject: (project: Project) => void;
}

export default function SelectedWorksFeed({ projects, theme, onSelectProject }: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="selected-works-section" className="relative w-full py-16 sm:py-24 z-10">
      {/* Center Feed Column */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col items-center gap-24 sm:gap-36">
        {projects.map((project, index) => {
          const isHovered = hoveredId === project.id;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[86vw] sm:w-[480px] md:w-[540px] lg:w-[580px] aspect-[3/4] group cursor-pointer"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectProject(project)}
            >
              {/* Outer Rotated Diamond Framing Accents */}
              <div className="absolute -inset-6 sm:-inset-10 pointer-events-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div
                  className="w-full h-full border border-black/20 rotate-45 transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{
                    borderColor: theme !== 'noir' ? project.colorScheme.accent : 'rgba(0,0,0,0.25)',
                  }}
                />
              </div>

              {/* Card Container */}
              <div className="relative w-full h-full overflow-hidden bg-neutral-900 shadow-2xl transition-all duration-700 ease-out group-hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)]">
                {/* Project Image */}
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-108"
                  style={{
                    filter:
                      theme === 'noir'
                        ? 'grayscale(100%) contrast(115%)'
                        : 'saturate(115%) contrast(106%) brightness(0.98)',
                  }}
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                {/* Center Target Box Crosshair (Exact Agentura UI detail) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 border border-white/40 flex items-center justify-center backdrop-blur-[2px] transition-all duration-500 group-hover:scale-110 group-hover:border-white">
                    <div className="w-1.5 h-1.5 bg-white transition-all duration-300 group-hover:bg-amber-300" />
                  </div>
                </div>

                {/* Floating Project Title pill on hover (Matches 00:15 SILHOUETTE, 00:19 HELIX, 00:24 SENS) */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-all duration-500">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{
                      opacity: isHovered ? 1 : 0,
                      scale: isHovered ? 1 : 0.9,
                      y: isHovered ? 0 : 10,
                    }}
                    transition={{ duration: 0.3 }}
                    className="bg-black/80 backdrop-blur-md text-white px-5 py-2.5 border border-white/20 shadow-2xl flex items-center gap-2.5"
                  >
                    <span className="font-mono-hud text-xs sm:text-sm font-bold tracking-[0.25em] uppercase">
                      {project.title}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                  </motion.div>

                  {/* Category & Client preview on bottom inside card */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white font-mono-hud text-[10px] sm:text-[11px] tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1">
                      {project.category}
                    </span>
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Subtle corner index badge */}
                <div className="absolute top-4 left-4 font-mono-hud text-[10px] text-white/70 bg-black/40 px-2 py-0.5 pointer-events-none">
                  0{index + 1} // {project.client.slice(0, 10)}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
