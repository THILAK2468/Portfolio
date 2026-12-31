import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { styles } from '../constants/styles';
import { navLinks, profile } from '../data/portfolio';
import logo from '../assets/logo.svg';
import menuIcon from '../assets/menu.svg';
import closeIcon from '../assets/close.svg';

export default function Navbar() {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 80);
      if (scrollTop <= 80) setActive('');
    };

    const navbarHighlighter = () => {
      const sections = document.querySelectorAll('section[id]');
      sections.forEach((current) => {
        const sectionId = current.getAttribute('id');
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.getBoundingClientRect().top - sectionHeight * 0.25;
        if (sectionTop < 0 && sectionTop + sectionHeight > 0) {
          setActive(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scroll', navbarHighlighter, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', navbarHighlighter);
    };
  }, []);

  return (
    <nav
      className={`${styles.paddingX} fixed top-0 z-30 flex w-full items-center py-4 transition-colors duration-300 ${
        scrolled ? 'bg-primary/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0"
          onClick={() => {
            setActive('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img src={logo} alt="CT logo" className="h-9 w-9 object-contain" />
          <p className="flex cursor-pointer text-[16px] sm:text-[18px] font-bold text-white">
            {profile.name}
            <span className="hidden lg:inline text-secondary font-medium">
              &nbsp;| AI &amp; ML
            </span>
          </p>
        </a>

        {/* Desktop Nav + Resume Shortcut */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <ul className="list-none flex flex-row gap-6 lg:gap-8">
            {navLinks.map((nav) => (
              <li
                key={nav.id}
                className={`${
                  active === nav.id ? 'text-white' : 'text-secondary'
                } cursor-pointer text-[15px] lg:text-[16px] font-medium hover:text-white transition-colors`}
              >
                <a href={`#${nav.id}`}>{nav.title}</a>
              </li>
            ))}
          </ul>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#915EFF] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(145,94,255,0.4)] hover:bg-[#7c4dff] transition-all shrink-0"
          >
            <FileText className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex flex-1 items-center justify-end gap-3 md:hidden">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-[#915EFF] px-3 py-1.5 text-xs font-semibold text-white"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setToggle(!toggle)}
            aria-label={toggle ? 'Close menu' : 'Open menu'}
            className="p-1 cursor-pointer"
          >
            <img
              src={toggle ? closeIcon : menuIcon}
              alt="menu"
              className="h-[26px] w-[26px] object-contain"
            />
          </button>

          <div
            className={`${
              !toggle ? 'hidden' : 'flex'
            } black-gradient absolute right-0 top-16 z-20 mx-4 my-2 min-w-[170px] rounded-xl border border-white/10 p-6 shadow-2xl`}
          >
            <ul className="flex flex-1 list-none flex-col items-start justify-end gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`cursor-pointer text-[16px] font-medium ${
                    active === nav.id ? 'text-white' : 'text-secondary'
                  }`}
                  onClick={() => setToggle(false)}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10 w-full">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setToggle(false)}
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#c4b5fd]"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Resume PDF</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
