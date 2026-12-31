import { useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import githubIcon from '../assets/github.png';
import SectionWrapper from '../hoc/SectionWrapper';
import { fadeIn } from '../utils/motion';
import { Header } from './atoms/Header';
import { projects } from '../data/portfolio';
import ProjectModal from './ProjectModal';

function ProjectCard({ index, project, onInspect }) {
  const { name, description, tags, image, sourceCodeLink, linkType, linkLabel } =
    project;

  return (
    <motion.div
      variants={fadeIn('up', 'spring', index * 0.25, 0.75)}
      className="w-full"
    >
      <Tilt
        glareEnable
        tiltEnable
        tiltMaxAngleX={22}
        tiltMaxAngleY={22}
        glareColor="#aaa6c3"
        className="h-full"
      >
        <div className="bg-tertiary border border-white/10 flex h-full flex-col rounded-2xl p-5 shadow-card">
          <div
            onClick={() => onInspect(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onInspect(project);
              }
            }}
            aria-label={`Inspect ${name}`}
            className="relative aspect-video w-full overflow-hidden rounded-2xl cursor-pointer bg-black-200"
          >
            <img
              src={image}
              alt={name}
              className="h-full w-full rounded-2xl object-cover"
            />
            <div className="absolute inset-0 m-3 flex justify-end items-start">
              <a
                href={sourceCodeLink}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                title={linkLabel}
                aria-label={`${name} ${linkLabel}`}
                className="black-gradient flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 hover:scale-110 transition-transform"
              >
                {linkType === 'live' ? (
                  <ExternalLink className="h-4 w-4 text-white" />
                ) : (
                  <img
                    src={githubIcon}
                    alt="github"
                    className="h-1/2 w-1/2 object-contain"
                  />
                )}
              </a>
            </div>
          </div>

          <div className="mt-5 flex-1">
            <h3 className="text-[22px] sm:text-[24px] font-bold text-white leading-snug">
              {name}
            </h3>
            <p className="text-secondary mt-2 text-[14px] leading-relaxed">
              {description}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <p key={tag.name} className={`text-[13px] sm:text-[14px] ${tag.color}`}>
                #{tag.name}
              </p>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#c4b5fd] hover:text-white transition-colors cursor-pointer"
            >
              <span>Architecture Details</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={sourceCodeLink}
              target="_blank"
              rel="noreferrer"
              className="text-xs sm:text-sm font-medium text-secondary hover:text-white transition-colors"
            >
              {linkLabel} ↗
            </a>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
}

function Works() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <Header useMotion p="My Work" h2="Projects." />

      <div className="flex w-full">
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className="text-secondary mt-3 max-w-3xl text-[16px] sm:text-[17px] leading-[28px] sm:leading-[30px]"
        >
          Following projects showcase my skills and hands-on engineering across
          Multilingual Speech AI, Generative AI with LLM failover, assistive
          Computer Vision smart glasses, and Deep Learning classification.
        </motion.p>
      </div>

      <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-7">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            index={index}
            project={project}
            onInspect={setSelectedProject}
          />
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default SectionWrapper(Works, 'projects');
