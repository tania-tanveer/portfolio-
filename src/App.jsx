import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Services from './sections/Services.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './components/Footer.jsx';
import Particles from './components/Particles.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    root.classList.toggle('dark', theme === 'dark');
    body.classList.toggle('light', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      <motion.div
        className="fixed left-0 top-0 z-[80] h-1 origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-purple-300"
        style={{ scaleX }}
      />
      <CustomCursor />
      <div className="relative min-h-screen overflow-hidden bg-[#09070f] text-white transition-colors duration-500 light:bg-[#f8f5ff] light:text-slate-950">
        <Particles />
        <Navbar theme={theme} setTheme={setTheme} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
