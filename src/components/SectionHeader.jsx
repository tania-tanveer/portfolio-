import { motion } from 'framer-motion';
import { fadeUp } from '../utils/motion.js';

export default function SectionHeader({ eyebrow, title, copy }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="mb-3 text-xs font-black uppercase tracking-[0.35em] text-fuchsia-300 light:text-violet-700">
        {eyebrow}
      </p>
      <h2 className="gradient-text text-3xl font-black sm:text-4xl lg:text-5xl">{title}</h2>
      {copy && <p className="mt-5 text-base leading-8 text-white/70">{copy}</p>}
    </motion.div>
  );
}
