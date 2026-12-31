import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-tertiary shadow-2xl overflow-hidden my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/80 border border-white/15 text-white hover:bg-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-video w-full bg-black-200">
              <img
                src={project.image}
                alt={project.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tertiary via-transparent to-transparent" />
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-white"
                >
                  {project.name}
                </h3>
                <p className="text-sm text-[#c4b5fd] mt-1">{project.subtitle}</p>
              </div>

              <p className="text-sm sm:text-base text-secondary leading-relaxed">
                {project.description}
              </p>

              <div className="space-y-2.5">
                <h4 className="text-xs uppercase tracking-widest text-secondary">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-white-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00cea8] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs uppercase tracking-widest text-secondary">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-black-100 px-3 py-1 text-xs text-white-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end">
                <a
                  href={project.sourceCodeLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#915EFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#7c4dff] transition-colors"
                >
                  {project.linkType === 'github' ? (
                    <Github className="w-4 h-4" />
                  ) : (
                    <ExternalLink className="w-4 h-4" />
                  )}
                  <span>{project.linkLabel}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
