import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiMail } from 'react-icons/fi';
import { profile, stackIcons } from '../data/portfolio.js';
import { fadeUp, stagger } from '../utils/motion.js';

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = profile.typingRoles[roleIndex];
    const speed = deleting ? 42 : 78;
    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        window.setTimeout(() => setDeleting(true), 900);
        return;
      }
      if (deleting && text === '') {
        setDeleting(false);
        setRoleIndex((roleIndex + 1) % profile.typingRoles.length);
        return;
      }
      setText(current.slice(0, text.length + (deleting ? -1 : 1)));
    }, speed);
    return () => window.clearTimeout(timer);
  }, [deleting, roleIndex, text]);

  return (
    <span className="text-fuchsia-300">
      {text}
      <span className="ml-1 animate-pulse">|</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="section flex min-h-screen items-center pt-32">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={stagger} initial="hidden" animate="show" className="relative z-10">
          <motion.p variants={fadeUp} className="mb-4 text-sm font-black uppercase tracking-[0.35em] text-purple-200">
            Available for premium web projects
          </motion.p>
          <motion.h1 variants={fadeUp} className="max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Hi, I am <span className="gradient-text">{profile.name}</span>
          </motion.h1>
          <motion.h2 variants={fadeUp} className="mt-5 text-2xl font-bold text-white/85 sm:text-3xl">
            <TypingText />
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            {profile.intro}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <a className="btn-primary" href={profile.cv} download>
              <FiDownload /> Download CV
            </a>
            <a className="btn-secondary" href={`mailto:${profile.email}`}>
              <FiMail /> Hire Me
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-8 flex items-center gap-3">
            {profile.socials.map((social) => {
              const Icon = social.icon;
              return (
                <a key={social.label} href={social.href} aria-label={social.label} className="icon-button">
                  <Icon />
                </a>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative z-10 mx-auto w-full max-w-md"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          <div className="relative mx-auto aspect-square max-w-sm rounded-full p-1">
            <div className="absolute inset-0 animate-borderSpin rounded-full bg-[conic-gradient(from_90deg,transparent,#c084fc,#7c3aed,#22d3ee,transparent)]" />
            <div className="relative m-2 grid h-[calc(100%-1rem)] place-items-center overflow-hidden rounded-full border border-white/15 bg-gradient-to-br from-violet-950 via-fuchsia-950 to-slate-950">
              <img src="/profile.svg" alt="Tania Tanveer profile portrait" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="glass mt-8 rounded-3xl p-5">
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {stackIcons.map((Icon, index) => (
                <motion.div
                  key={index}
                  className="grid aspect-square place-items-center rounded-2xl border border-white/10 bg-white/10 text-2xl text-fuchsia-200"
                  whileHover={{ y: -6, rotate: 4 }}
                >
                  <Icon />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 rounded-full border border-white/15 p-4 text-white/70 transition hover:text-fuchsia-300 md:block"
        aria-label="Scroll to about section"
      >
        <FiArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
