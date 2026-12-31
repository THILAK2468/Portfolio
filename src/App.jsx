import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Tech from './components/Tech';
import Works from './components/Works';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import { StarsCanvas } from './components/canvas';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="bg-primary relative z-0">
        <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
          <Navbar />
          <Hero />
        </div>

        <About />
        <Experience />
        <Tech />
        <Works />
        <Certifications />

        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </MotionConfig>
  );
}
