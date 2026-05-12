import { useState, useEffect, type ComponentType } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import type { LucideProps } from 'lucide-react';
import { Menu, X, Zap, LogOut, LayoutDashboard, User, Bell, MessageSquare, Search, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';

interface NavLinkItem {
  label: string;
  to: string;
  icon?: ComponentType<LucideProps>;
}

const publicLinks: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const patientLinks: NavLinkItem[] = [
  { label: 'Find Doctors', to: '/search', icon: Search },
  { label: 'My Appointments', to: '/appointments', icon: Calendar },
  { label: 'Messages', to: '/chat', icon: MessageSquare },
];

const doctorLinks: NavLinkItem[] = [
  { label: 'Dashboard', to: '/doctor/dashboard', icon: LayoutDashboard },
  { label: 'My Profile', to: '/doctor/profile', icon: User },
  { label: 'Availability', to: '/doctor/availability', icon: Calendar },
  { label: 'Messages', to: '/chat', icon: MessageSquare },
];

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();

  const role = user?.role;
  const navLinks = !isAuthenticated
    ? publicLinks
    : role === 'DOCTOR'
    ? doctorLinks
    : patientLinks;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-950/90 backdrop-blur-lg border-b border-white/5 shadow-xl' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl group">
          <span className="bg-emerald-600 rounded-lg p-1.5 group-hover:bg-emerald-500 transition-colors">
            <Zap size={18} className="text-white" />
          </span>
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            SmartDoctor
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 flex items-center gap-2 ${
                    isActive
                      ? 'text-white bg-white/10'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {l.icon && <l.icon size={16} />}
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
              >
                <Avatar
                  size="sm"
                  fallback={user?.email?.split('@')[0] || 'U'}
                />
                <span className="hidden lg:block max-w-[120px] truncate">
                  {user?.email?.split('@')[0]}
                </span>
              </button>
              <button
                onClick={logout}
                className="text-slate-400 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-red-500/10"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link to="/signup">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors text-slate-300"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Notification Dropdown */}
      <AnimatePresence>
        {notifOpen && isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-4 top-16 w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 max-h-96 overflow-y-auto"
          >
            <div className="p-4 border-b border-slate-800">
              <h3 className="font-semibold text-white">Notifications</h3>
            </div>
            <div className="p-4 text-center text-slate-500 text-sm">
              No new notifications
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-slate-900/95 backdrop-blur-xl border-b border-white/5 px-4 pb-4 pt-2"
          >
            <ul className="flex flex-col gap-1 mb-4">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive ? 'text-white bg-white/10' : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    {l.icon && <l.icon size={16} />}
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            {isAuthenticated ? (
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  onClick={() => {
                    navigate('/dashboard');
                    setMobileOpen(false);
                  }}
                >
                  Dashboard
                </Button>
                <Button variant="danger" size="sm" onClick={logout}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Button variant="secondary" fullWidth>
                    Log in
                  </Button>
                </Link>
                <Link to="/signup" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Button fullWidth>Sign up</Button>
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
