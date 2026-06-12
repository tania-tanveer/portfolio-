import { FiArrowUp } from 'react-icons/fi';
import { navLinks, profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/20 light:bg-white/50">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="text-lg font-black">Tania.dev</p>
          <p className="mt-1 text-sm text-white/60">Copyright {new Date().getFullYear()} Tania Tanveer. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {navLinks.slice(0, 6).map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-white/60 hover:text-fuchsia-300">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {profile.socials.map((social) => {
            const Icon = social.icon;
            return (
              <a key={social.label} href={social.href} className="icon-button" aria-label={social.label}>
                <Icon />
              </a>
            );
          })}
          <a href="#home" className="icon-button" aria-label="Scroll to top">
            <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
