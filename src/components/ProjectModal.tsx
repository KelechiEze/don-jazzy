import { motion, AnimatePresence } from 'motion/react';
import { Project, ColorTheme } from '../types';
import { X, ArrowRight, ArrowLeft, ExternalLink, Award, CheckCircle, Sparkles } from 'lucide-react';

interface Props {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  allProjects: Project[];
  theme: ColorTheme;
}

export default function ProjectModal({ project, onClose, onSelectProject, allProjects, theme }: Props) {
  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-xl flex justify-end">
        {/* Backdrop dismiss */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 cursor-pointer"
          onClick={onClose}
        />

        {/* Slide-over Content Drawer */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 250 }}
          className="relative z-10 w-full max-w-4xl min-h-screen bg-[#f3f2ee] text-[#111111] p-6 sm:p-12 shadow-2xl flex flex-col justify-between overflow-y-auto"
        >
          {/* Header Controls */}
          <div>
            <div className="flex items-center justify-between border-b border-black/15 pb-6 mb-8">
              <div className="flex items-center gap-3">
                <span className="font-mono-hud text-xs font-bold px-2.5 py-1 bg-black text-white uppercase">
                  {project.year}
                </span>
                <span className="font-mono-hud text-xs tracking-wider uppercase text-neutral-600">
                  {project.category}
                </span>
              </div>

              <button
                id="close-project-modal-btn"
                onClick={onClose}
                className="p-3 border border-black bg-white hover:bg-black hover:text-white transition-all cursor-pointer shadow-md"
                aria-label="Close Project Detail"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Project Title & Client */}
            <div className="mb-8">
              <h2 className="font-display text-4xl sm:text-6xl font-black tracking-tight uppercase mb-3">
                {project.title}
              </h2>
              <p className="font-mono-hud text-sm sm:text-base text-neutral-600 uppercase font-semibold">
                CLIENT // {project.client}
              </p>
            </div>

            {/* Hero Detail Image */}
            <div className="relative w-full aspect-[16/10] bg-neutral-900 overflow-hidden shadow-xl mb-10 border border-black/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center"
                style={{
                  filter: theme === 'noir' ? 'grayscale(100%) contrast(115%)' : 'saturate(115%) contrast(106%)',
                }}
              />
            </div>

            {/* Overview & Synopsis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 border-b border-black/15 pb-10">
              <div>
                <h4 className="font-mono-hud text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">
                  THE BRIEF & SYNOPSIS
                </h4>
                <p className="text-sm sm:text-base leading-relaxed text-neutral-800">
                  {project.details.synopsis}
                </p>
                <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="font-mono-hud text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">
                  ART DIRECTION & CRAFT
                </h4>
                <p className="text-sm leading-relaxed text-neutral-800 mb-6">
                  {project.details.artDirection}
                </p>

                <h4 className="font-mono-hud text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">
                  DELIVERABLES
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.details.deliverables.map((item) => (
                    <span
                      key={item}
                      className="font-mono-hud text-[11px] px-3 py-1 bg-white border border-black/20 uppercase font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {project.details.awards && (
                  <div className="mt-6 flex items-center gap-2 text-xs font-mono-hud font-bold text-amber-700 bg-amber-50 border border-amber-200 p-3">
                    <Award className="w-4 h-4" />
                    <span>{project.details.awards}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Gallery images */}
            {project.gallery.length > 1 && (
              <div className="space-y-6 mb-12">
                <h4 className="font-mono-hud text-xs font-bold uppercase tracking-widest text-neutral-500">
                  PROJECT ARTIFACTS & ARCHIVE
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.gallery.map((img, i) => (
                    <div key={i} className="aspect-[4/3] bg-neutral-900 overflow-hidden border border-black/10">
                      <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover object-center" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Navigation between projects */}
          <div className="pt-8 border-t border-black/15 flex items-center justify-between">
            <button
              onClick={() => onSelectProject(prevProject)}
              className="flex items-center gap-3 font-mono-hud text-xs font-bold uppercase hover:text-amber-600 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>PREVIOUS: {prevProject.title}</span>
            </button>

            <button
              onClick={() => onSelectProject(nextProject)}
              className="flex items-center gap-3 font-mono-hud text-xs font-bold uppercase hover:text-amber-600 transition-colors cursor-pointer"
            >
              <span>NEXT: {nextProject.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
