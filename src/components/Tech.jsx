import { motion } from 'framer-motion';
import { BallCanvas } from './canvas';
import SectionWrapper from '../hoc/SectionWrapper';
import { Header } from './atoms/Header';
import { technologies, skillGroups } from '../data/portfolio';
import { fadeIn } from '../utils/motion';

function Tech() {
  return (
    <>
      <Header useMotion p="Technical Focus" h2="Skills." />

      {/* 3D Floating Skill Spheres */}
      <div className="mt-12 flex flex-row flex-wrap justify-center gap-8 sm:gap-10">
        {technologies.map((technology) => (
          <div
            className="flex flex-col items-center gap-2"
            key={technology.name}
          >
            <div className="h-24 w-24 sm:h-28 sm:w-28 cursor-grab active:cursor-grabbing">
              <BallCanvas icon={technology.icon} />
            </div>
            <span className="text-xs sm:text-sm font-medium text-secondary">
              {technology.name}
            </span>
          </div>
        ))}
      </div>

      {/* Categorized Skill Cards (AI & ML, Programming Languages [Python, SQL], Interpersonal) */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.id}
            variants={fadeIn('up', 'spring', idx * 0.15, 0.7)}
            className="rounded-2xl border border-white/10 bg-tertiary p-6 shadow-card"
          >
            <h3 className="text-[19px] font-bold text-white">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-black-100 px-3 py-1.5 text-xs sm:text-[13px] font-medium text-white-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}

export default SectionWrapper(Tech, 'skills');
