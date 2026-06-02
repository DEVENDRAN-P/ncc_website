import { Link } from 'react-router-dom';
import BrandText from './BrandText';

const QUICK_LINKS = [
  { label: 'Home',         to: '/' },
  { label: 'About NCC',   to: '/about' },
  { label: 'Activities',  to: '/activities' },
  { label: 'Achievements',to: '/achievements' },
  { label: 'Gallery',     to: '/gallery' },
  { label: 'Alumni',      to: '/alumni' },
  { label: 'Contact',     to: '/contact' },
  { label: 'Join NCC',    to: '/join' },
];

const SOCIAL = [
  { label: 'Instagram', emoji: '📸', href: '#' },
  { label: 'YouTube',   emoji: '▶️',  href: '#' },
  { label: 'Twitter/X', emoji: '🐦', href: '#' },
  { label: 'LinkedIn',  emoji: '💼', href: '#' },
  { label: 'Facebook',  emoji: '📘', href: '#' },
];

export default function FooterSection() {
  return (
    <footer className="bg-[#06172c] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src="/cit-logo.png" alt="CIT" className="h-9 w-auto" />
              <img src="/ncc-logo-.png" alt="NCC" className="h-9 w-auto" />
              <BrandText className="text-white font-black text-lg tracking-wider" />
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              National Cadet Corps unit at Chennai Institute of Technology — shaping disciplined, patriotic, and capable young leaders since 2001.
            </p>
            <div className="flex items-center gap-1">
              <span className="text-[#D4A017] text-xs">Unity &amp; Discipline</span>
              <span className="text-white/20 mx-1">·</span>
              <span className="text-white/40 text-xs">Est. 2001</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white/30 text-xs font-bold tracking-widest uppercase mb-4">Quick Links</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {QUICK_LINKS.map((l) => (
                <Link key={l.label} to={l.to} className="text-white/50 hover:text-[#D4A017] transition-colors duration-200 text-sm">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-white/30 text-xs font-bold tracking-widest uppercase mb-4">Follow Us</p>
            <div className="space-y-2">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="flex items-center gap-3 text-white/50 hover:text-[#D4A017] transition-colors duration-200 text-sm"
                >
                  <span>{s.emoji}</span>
                  <span>{s.label}</span>
                </a>
              ))}
              <a
                href="https://citchennai.net"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/50 hover:text-[#D4A017] transition-colors duration-200 text-sm mt-2"
              >
                <span>🌐</span>
                <span>CIT Official Website</span>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <p className="text-white/30 text-xs font-bold tracking-widest uppercase mb-4">Contact Info</p>
            <div className="space-y-3 text-sm text-white/50">
              <div>
                <p className="text-white/70 font-semibold text-xs mb-0.5">ADDRESS</p>
                <p>Chennai Institute of Technology</p>
                <p>Sarathy Nagar, Kundrathur</p>
                <p>Chennai, Tamil Nadu – 600 069</p>
              </div>
              <div>
                <p className="text-white/70 font-semibold text-xs mb-0.5">PHONE</p>
                <p>+91 44 6741 0000 (Ext. 210)</p>
              </div>
              <div>
                <p className="text-white/70 font-semibold text-xs mb-0.5">EMAIL</p>
                <p>ncc@citchennai.net</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/30 text-xs text-center sm:text-left">
            © 2025 CIT NCC Portal. Chennai Institute of Technology. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            National Cadet Corps – Tamil Nadu & Puducherry Directorate
          </p>
        </div>
      </div>
    </footer>
  );
}
