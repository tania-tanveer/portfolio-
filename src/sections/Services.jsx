import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader.jsx';
import { services } from '../data/portfolio.js';
import { fadeUp, stagger } from '../utils/motion.js';

export default function Services() {
  return (
    <section id="services" className="section">
      <SectionHeader
        eyebrow="Services"
        title="Services for teams that care about quality."
        copy="From first idea to launch-ready product, each service is built around clear outcomes."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              className="glass relative overflow-hidden rounded-[28px] p-6"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-fuchsia-500/20 blur-2xl" />
              <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-3xl text-fuchsia-200">
                <Icon />
              </div>
              <h3 className="relative mt-6 text-xl font-black">{service.title}</h3>
              <p className="relative mt-4 leading-7 text-white/70">{service.description}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
