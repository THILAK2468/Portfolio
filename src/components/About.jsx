import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import SectionWrapper from '../hoc/SectionWrapper';
import { fadeIn } from '../utils/motion';
import { Header } from './atoms/Header';
import { profile, services } from '../data/portfolio';

function ServiceCard({ index, title, icon }) {
  return (
    <Tilt
      glareEnable
      tiltEnable
      tiltMaxAngleX={25}
      tiltMaxAngleY={25}
      glareColor="#aaa6c3"
      className="w-full xs:w-[250px]"
    >
      <motion.div
        variants={fadeIn('right', 'spring', index * 0.25, 0.75)}
        className="green-pink-gradient shadow-card w-full rounded-[20px] p-[1px]"
      >
        <div className="bg-tertiary flex min-h-[250px] flex-col items-center justify-evenly rounded-[20px] px-8 py-6">
          <img src={icon} alt={title} className="h-16 w-16 object-contain" />
          <h3 className="text-center text-[19px] font-bold text-white">{title}</h3>
        </div>
      </motion.div>
    </Tilt>
  );
}

function About() {
  return (
    <>
      <Header useMotion p="Introduction" h2="Overview." />

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="text-secondary mt-4 max-w-3xl text-[16px] sm:text-[17px] leading-[28px] sm:leading-[30px]"
      >
        {profile.objective}
      </motion.p>

      <div className="mt-14 sm:mt-20 flex flex-wrap justify-center lg:justify-between gap-7">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
}

export default SectionWrapper(About, 'about');
