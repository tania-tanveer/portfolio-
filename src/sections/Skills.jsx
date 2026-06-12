import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader.jsx';
import { skills } from '../data/portfolio.js';
import { fadeUp, stagger } from '../utils/motion.js';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader
        eyebrow="Skills"
        title="A modern stack for fast, polished digital products."
        copy="Frontend craft, backend structure, database fluency, and practical AI tooling."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        {skills.map((group) => {
          const Icon = group.icon;
          return (
            <motion.div key={group.group} variants={fadeUp} className="glass rounded-[28px] p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/20 text-2xl text-fuchsia-200">
                  <Icon />
                </div>
                <h3 className="text-xl font-black">{group.group}</h3>
              </div>
              <div className="space-y-5">
                {group.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex justify-between text-sm font-bold">
                      <span>{skill.name}</span>
                      <span className="text-fuchsia-200">{skill.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
