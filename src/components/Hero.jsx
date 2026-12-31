import { motion } from 'framer-motion';
import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import { styles } from '../constants/styles';
import { ComputersCanvas } from './canvas';
import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section className="relative mx-auto min-h-[600px] sm:h-screen w-full overflow-hidden">
      <div
        className={`relative sm:absolute inset-x-0 top-0 pt-28 sm:pt-[115px] pb-16 sm:pb-0 mx-auto max-w-7xl ${styles.paddingX} flex flex-row items-start gap-5 z-10 pointer-events-none`}
      >
        <div className="mt-4 flex flex-col items-center justify-center shrink-0">
          <div className="h-5 w-5 rounded-full bg-[#915EFF]" />
          <div className="violet-gradient h-40 w-1 sm:h-72" />
        </div>

        <div className="pointer-events-auto">
          <h1 className={styles.heroHeadText}>
            Hi, I&apos;m <span className="text-[#915EFF]">{profile.name}</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 max-w-2xl`}>
            {profile.heroLines[0]} <br className="hidden sm:block" />
            {profile.heroLines[1]}
          </p>

          {/* Quick Shortcuts: Resume PDF + Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#915EFF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_6px_24px_rgba(145,94,255,0.45)] hover:bg-[#7c4dff] transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Open Resume</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-tertiary/80 backdrop-blur-sm px-3.5 py-2.5 text-xs sm:text-sm font-medium text-white hover:border-[#915EFF] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-tertiary/80 backdrop-blur-sm px-3.5 py-2.5 text-xs sm:text-sm font-medium text-white hover:border-[#915EFF] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-sky-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-tertiary/80 backdrop-blur-sm px-3.5 py-2.5 text-xs sm:text-sm font-medium text-white hover:border-[#915EFF] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#c4b5fd]" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>

      {/* Interactive 3D Desktop PC Model (renders on >640px screens) */}
      <div className="hidden sm:block absolute inset-0">
        <ComputersCanvas />
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 sm:bottom-10 flex w-full items-center justify-center z-10">
        <a href="#about" aria-label="Scroll to About section">
          <div className="border-secondary flex h-[56px] w-[32px] items-start justify-center rounded-3xl border-4 p-1.5">
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: 'loop' }}
              className="bg-secondary mb-1 h-2.5 w-2.5 rounded-full"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
