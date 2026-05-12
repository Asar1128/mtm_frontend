import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Stethoscope, Shield, MessageSquare, Video, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { sanitizeInput } from '@/utils/security';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitized = sanitizeInput(searchQuery);
    if (sanitized.trim()) {
      navigate(`/search?q=${encodeURIComponent(sanitized)}`);
    }
  };

  const features = [
    { icon: Search, title: 'AI-Powered Search', desc: 'Describe symptoms in natural language and get matched with the best specialists' },
    { icon: Stethoscope, title: 'Verified Doctors', desc: 'All doctors are verified professionals with real ratings and reviews' },
    { icon: Calendar, title: 'Instant Booking', desc: 'See real-time availability and book appointments in seconds' },
    { icon: Video, title: 'Online & Physical', desc: 'Choose between video consultations or in-person visits' },
    { icon: MessageSquare, title: 'AI Chat Assistant', desc: 'Get help collecting symptoms and booking even when doctors are busy' },
    { icon: Shield, title: 'Secure & Private', desc: 'End-to-end encrypted chat and AES-256 encrypted medical data' },
  ];

  const stats = [
    { value: '500+', label: 'Verified Doctors' },
    { value: '10k+', label: 'Patients Helped' },
    { value: '50+', label: 'Cities Covered' },
    { value: '4.8', label: 'Average Rating' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/20 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-sm font-medium mb-6"
          >
            <Stethoscope size={14} /> Pakistan's Smartest Healthcare Platform
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Find the Right Doctor,{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Instantly
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto"
          >
            Search by symptoms, specialization, or location. Book appointments online or in-person. 
            Chat with AI when doctors are busy.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto"
          >
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <Input
                  placeholder="e.g., back pain in Lahore or cardiologist"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button type="submit" size="lg">
                Search
              </Button>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 flex flex-wrap justify-center gap-2"
          >
            <span className="text-sm text-slate-500">Popular:</span>
            {['Cardiologist', 'Dermatologist', 'Orthopedic', 'Dentist', 'General Physician'].map((tag) => (
              <button
                key={tag}
                onClick={() => navigate(`/search?specialization=${encodeURIComponent(tag)}`)}
                className="px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors text-xs"
              >
                {tag}
              </button>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
                <p className="text-2xl font-bold text-emerald-400">{s.value}</p>
                <p className="text-xs text-slate-500 mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Simple, fast, and secure healthcare access for everyone in Pakistan
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                  <feature.icon className="text-emerald-400" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-slate-400 mb-8">
            Join thousands of patients and doctors already using SmartDoctor across Pakistan
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" onClick={() => navigate('/signup')}>
              Sign Up as Patient
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/signup')}>
              Join as Doctor
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
