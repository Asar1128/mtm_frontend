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
  <footer className="border-t border-theme-primary-light/50 bg-white">
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-4 text-theme-text">
            <span className="bg-theme-primary rounded-lg p-1.5"><Zap size={18} className="text-white" /></span>
            <span>MTM</span>
          </Link>
          <p className="text-theme-muted text-sm leading-relaxed">
            Modern full-stack platform built for scale and speed, bringing healthcare to your fingertips.
          </p>
          {/* Socials */}
          <div className="flex gap-3 mt-6">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-theme-muted hover:text-theme-primary transition-colors p-2 rounded-xl bg-theme-primary-light/30 hover:bg-theme-primary-light"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([group, links]) => (
          <div key={group}>
            <h4 className="text-sm font-bold text-theme-text mb-4 uppercase tracking-wider">{group}</h4>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm font-medium text-theme-muted hover:text-theme-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-theme-primary-light/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-medium text-theme-muted">
        <p>© {new Date().getFullYear()} MTM. All rights reserved.</p>
        <p>Built with React + Spring Boot</p>
      </div>
    </div>
  </footer>
);

export default Footer;
