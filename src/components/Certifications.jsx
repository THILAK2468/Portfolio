import { motion } from 'framer-motion';
import { Award, Briefcase, ExternalLink, ShieldCheck } from 'lucide-react';
import { styles } from '../constants/styles';
import { fadeIn } from '../utils/motion';
import { certifications } from '../data/portfolio';
import { Header } from './atoms/Header';
import SectionWrapper from '../hoc/SectionWrapper';

function CertificationCard({ index, cert }) {
  const Icon =
    cert.badge === 'Internship'
      ? Briefcase
      : cert.badge === 'SAP Certified'
      ? ShieldCheck
      : Award;

  return (
    <motion.div
      variants={fadeIn('', 'spring', index * 0.25, 0.75)}
      className="bg-black-200 border border-white/10 flex flex-col justify-between w-full rounded-3xl p-7 sm:p-8"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tertiary border border-[#915EFF]/40 text-[#c4b5fd]">
            <Icon className="w-5 h-5" />
          </div>
          <span className="rounded-full bg-tertiary border border-white/10 px-3 py-1 text-xs font-medium text-secondary">
            {cert.date}
          </span>
        </div>

        <h3 className="mt-5 text-[19px] sm:text-[21px] font-bold text-white leading-snug">
          {cert.title}
        </h3>
        <p className={`mt-1 text-[13px] font-semibold ${cert.gradient}`}>
          @{cert.issuer} · {cert.badge}
        </p>

        <p className="mt-4 text-[14px] tracking-wide text-secondary leading-relaxed">
          {cert.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10">
        <a
          href={cert.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tertiary border border-white/15 px-4 py-2.5 text-sm font-semibold text-white hover:border-[#915EFF] hover:bg-[#915EFF]/20 transition-all"
        >
          <span>View Certificate</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}

function Certifications() {
  return (
    <div className="bg-black-100 mt-4 rounded-[20px] overflow-hidden">
      <div className={`${styles.padding} bg-tertiary min-h-[260px] rounded-2xl`}>
        <Header useMotion p="Verified Credentials" h2="Certifications." />
      </div>

      <div
        className={`${styles.paddingX} -mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pb-14`}
      >
        {certifications.map((cert, index) => (
          <CertificationCard key={cert.title} index={index} cert={cert} />
        ))}
      </div>
    </div>
  );
}

export default SectionWrapper(Certifications, 'certifications');
