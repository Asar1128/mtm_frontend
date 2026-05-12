import { Link } from 'react-router-dom';
import { Zap, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const footerLinks = {
  Product:  [{ label: 'Home', to: '/' }, { label: 'Dashboard', to: '/dashboard' }],
  Company:  [{ label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }],
  Legal:    [{ label: 'Privacy Policy', to: '/privacy' }, { label: 'Terms of Service', to: '/terms' }],
};

const socials = [
  { icon: Github,   href: '#', label: 'GitHub'   },
  { icon: Twitter,  href: '#', label: 'Twitter'  },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Mail,     href: '#', label: 'Email'    },
];

const Footer = () => (
  <footer className="border-t border-white/5 bg-slate-950">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-3">
            <span className="bg-brand-600 rounded-lg p-1.5"><Zap size={18} className="text-white" /></span>
            <span className="gradient-text">MTM</span>
          </Link>
          <p className="text-slate-500 text-sm leading-relaxed">
            Modern full-stack platform built for scale and speed.
          </p>
          {/* Socials */}
          <div className="flex gap-3 mt-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-slate-500 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([group, links]) => (
          <div key={group}>
            <h4 className="text-sm font-semibold text-white mb-3">{group}</h4>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-slate-500 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
        <p>© {new Date().getFullYear()} MTM. All rights reserved.</p>
        <p>Built with React + Spring Boot</p>
      </div>
    </div>
  </footer>
);

export default Footer;
