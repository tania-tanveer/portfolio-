import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader.jsx';
import { fadeUp } from '../utils/motion.js';

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeader
        eyebrow="About"
        title="Developer, designer-minded builder, and AI automation partner."
        copy="I help founders and teams turn ideas into beautiful, fast, and dependable web experiences."
      />
      <div className="mx-auto max-w-4xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="glass rounded-[28px] p-7"
        >
          <h3 className="text-2xl font-black">Professional Introduction</h3>
          <p className="mt-5 leading-8 text-white/70">
            I specialize in modern React applications, WordPress business websites, and AI chatbot systems. My approach is
            simple: understand the audience, design a focused workflow, and ship a fast interface that feels polished in
            everyday use.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
