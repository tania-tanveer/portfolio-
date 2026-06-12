import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader.jsx';
import { projects } from '../data/portfolio.js';
import { fadeUp, stagger } from '../utils/motion.js';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], []);
  const filtered = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section">
      <SectionHeader
        eyebrow="Projects"
        title="Selected work with modern interfaces and useful systems."
        copy="Each card is ready for your real live demo and repository links."
      />
      <div className="mb-9 flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition ${
              filter === category
                ? 'bg-fuchsia-500 text-white shadow-glow'
                : 'border border-white/10 bg-white/10 text-white/70 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-6 md:grid-cols-2"
      >
        {filtered.map((project) => (
          <motion.article key={project.title} variants={fadeUp} layout className="glass group overflow-hidden rounded-[28px]">
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-fuchsia-300">{project.category}</p>
              <h3 className="mt-3 text-2xl font-black">{project.title}</h3>
              <p className="mt-3 leading-7 text-white/70">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold text-purple-100 light:text-violet-800">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={project.demo} className="btn-primary">
                  <FiExternalLink /> Live Demo
                </a>
                <a href={project.github} className="btn-secondary">
                  <FaGithub /> GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
