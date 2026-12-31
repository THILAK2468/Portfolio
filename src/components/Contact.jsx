import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { EarthCanvas } from './canvas';
import SectionWrapper from '../hoc/SectionWrapper';
import { slideIn } from '../utils/motion';
import { Header } from './atoms/Header';
import { profile } from '../data/portfolio';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Contact from ${form.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi ${profile.name},\n\n${form.message.trim() || "I'd love to connect with you."}\n\nFrom: ${form.name.trim() || 'Visitor'} (${form.email.trim() || 'no email provided'})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="flex flex-col-reverse gap-10 overflow-hidden xl:mt-8 xl:flex-row">
      <motion.div
        variants={slideIn('left', 'tween', 0.15, 0.85)}
        className="bg-black-100 flex-[0.75] rounded-2xl p-6 sm:p-8 border border-white/10"
      >
        <Header useMotion={false} p="Get in touch" h2="Contact." />

        {/* Direct Links Bar */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#915EFF] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#7c4dff] transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Resume PDF</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-tertiary border border-white/10 px-3.5 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#915EFF] transition-colors"
          >
            <Linkedin className="w-4 h-4 text-sky-400" />
            <span>LinkedIn</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-tertiary border border-white/10 px-3.5 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#915EFF] transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href={profile.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-xl bg-tertiary border border-white/10 px-3.5 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#915EFF] transition-colors"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>{profile.phone}</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-tertiary border border-white/10 px-3.5 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#915EFF] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#c4b5fd]" />
            <span>{profile.email}</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
          <label className="flex flex-col">
            <span className="mb-3 font-medium text-white">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className="bg-tertiary placeholder:text-secondary rounded-lg border border-white/5 px-5 py-3.5 font-medium text-white outline-none focus:border-[#915EFF]"
            />
          </label>

          <label className="flex flex-col">
            <span className="mb-3 font-medium text-white">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email?"
              className="bg-tertiary placeholder:text-secondary rounded-lg border border-white/5 px-5 py-3.5 font-medium text-white outline-none focus:border-[#915EFF]"
            />
          </label>

          <label className="flex flex-col">
            <span className="mb-3 font-medium text-white">Your Message</span>
            <textarea
              rows={5}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What would you like to discuss?"
              className="bg-tertiary placeholder:text-secondary rounded-lg border border-white/5 px-5 py-3.5 font-medium text-white outline-none focus:border-[#915EFF] resize-none"
            />
          </label>

          <button
            type="submit"
            className="bg-tertiary shadow-primary border border-white/10 w-fit rounded-xl px-8 py-3 font-bold text-white shadow-md hover:border-[#915EFF] hover:bg-[#915EFF]/20 transition-all cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn('right', 'tween', 0.15, 0.85)}
        className="h-[340px] md:h-[500px] xl:h-auto xl:flex-1"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
}

export default SectionWrapper(Contact, 'contact');
