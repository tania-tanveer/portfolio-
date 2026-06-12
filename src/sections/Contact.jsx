import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader.jsx';
import { profile } from '../data/portfolio.js';
import { fadeUp } from '../utils/motion.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <SectionHeader
        eyebrow="Contact"
        title="Have a project in mind? Let's build something excellent."
        copy="Use the form, email directly, or connect through social channels."
      />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="glass rounded-[28px] p-6"
        >
          <h3 className="text-2xl font-black">Contact Details</h3>
          <div className="mt-6 space-y-4">
            <a className="flex items-center gap-4 rounded-2xl bg-white/10 p-4" href={`mailto:${profile.email}`}>
              <FiMail className="text-2xl text-fuchsia-300" />
              <span>{profile.email}</span>
            </a>
            <a className="flex items-center gap-4 rounded-2xl bg-white/10 p-4" href={`tel:${profile.phone}`}>
              <FiPhone className="text-2xl text-fuchsia-300" />
              <span>{profile.phone}</span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
              <FiMapPin className="text-2xl text-fuchsia-300" />
              <span>{profile.location}</span>
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            {profile.socials.map((social) => {
              const Icon = social.icon;
              return (
                <a key={social.label} href={social.href} className="icon-button" aria-label={social.label}>
                  <Icon />
                </a>
              );
            })}
          </div>
          <iframe
            title="Google map"
            className="mt-6 h-64 w-full rounded-[24px] border border-white/10"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Pakistan&output=embed"
          />
        </motion.div>
        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          onSubmit={handleSubmit}
          className="glass rounded-[28px] p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold">
              Name
              <input
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none transition focus:border-fuchsia-300"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none transition focus:border-fuchsia-300"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="mt-4 grid gap-2 text-sm font-bold">
            Message
            <textarea
              required
              rows="8"
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              className="resize-none rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none transition focus:border-fuchsia-300"
              placeholder="Tell me about your project..."
            />
          </label>
          <button className="btn-primary mt-5 w-full sm:w-auto" type="submit">
            <FiSend /> Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
