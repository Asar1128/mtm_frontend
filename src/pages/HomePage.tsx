import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Stethoscope, Shield, MessageSquare, Video, Calendar, ArrowRight, Sparkles, User, Users, Activity, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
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
    <div className="min-h-screen bg-theme-bg font-sans text-theme-text overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Background gradient blob */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-theme-primary-light/50 rounded-full opacity-60 -z-10 blur-[100px] translate-x-1/3 -translate-y-1/4"></div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-theme-primary-light/60 border border-theme-primary/20 text-theme-primary text-sm font-semibold mb-6"
            >
              <Stethoscope size={16} /> Pakistan's Smartest Healthcare Platform
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-[64px] font-bold text-theme-text mb-6 leading-[1.1] tracking-tight"
            >
              Find the Right Doctor,{' '}
              <span className="text-theme-primary relative inline-block whitespace-nowrap mt-2">
                Instantly
                <Sparkles className="absolute -top-5 -right-8 text-yellow-400 w-8 h-8 animate-pulse" />
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-theme-muted mb-8 max-w-lg leading-relaxed"
            >
              Search by symptoms, specialization, or location. Book appointments online or in-person. 
              Chat with AI when doctors are busy.
            </motion.p>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onSubmit={handleSearch}
              className="relative max-w-xl mb-8"
            >
              <div className="flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-2xl shadow-sm border border-theme-primary-light/50">
                <div className="flex-1 relative flex items-center px-4 h-14">
                  <Search className="text-theme-muted shrink-0" size={20} />
                  <input
                    type="text"
                    placeholder="e.g., back pain in Lahore..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none outline-none w-full px-3 text-theme-text placeholder:text-theme-muted font-medium h-full"
                  />
                </div>
                <button type="submit" className="h-14 px-8 rounded-xl bg-theme-primary hover:bg-theme-primary/90 text-white font-medium transition-colors shadow-lg shadow-theme-primary/20 shrink-0">
                  Search
                </button>
              </div>
            </motion.form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="text-sm font-medium text-theme-text mr-2">Popular:</span>
              {['Cardiologist', 'Dermatologist', 'Orthopedic'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => navigate(`/search?specialization=${encodeURIComponent(tag)}`)}
                  className="px-4 py-1.5 rounded-full bg-white border border-theme-primary-light text-theme-text hover:bg-theme-primary-light hover:text-theme-primary transition-colors text-sm font-medium shadow-sm"
                >
                  {tag}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Hero Image Side (Replicating the floaty stats) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative h-[500px] lg:h-[600px] w-full mt-10 lg:mt-0"
          >
            {/* The main image blob container */}
            <div className="absolute inset-0 bg-theme-card-blue rounded-[60px] overflow-hidden lg:ml-10">
              <img src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&q=80&w=800" alt="Doctors" className="w-full h-full object-cover object-top opacity-90 mix-blend-multiply" />
            </div>

            {/* Floating Stat 1 */}
            <div className="absolute top-20 -left-6 lg:left-0 bg-white p-4 rounded-2xl shadow-xl border border-white/50 backdrop-blur-sm flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="flex -space-x-3">
                <img src="https://ui-avatars.com/api/?name=Ali&background=random" className="w-10 h-10 rounded-full border-2 border-white" alt="Patient" />
                <img src="https://ui-avatars.com/api/?name=Sara&background=random" className="w-10 h-10 rounded-full border-2 border-white" alt="Patient" />
                <img src="https://ui-avatars.com/api/?name=Umar&background=random" className="w-10 h-10 rounded-full border-2 border-white" alt="Patient" />
              </div>
              <div>
                <p className="text-xl font-bold text-theme-text">10k+</p>
                <p className="text-xs font-medium text-theme-muted">Patients Helped</p>
              </div>
            </div>

            {/* Floating Stat 2 */}
            <div className="absolute bottom-32 -left-2 lg:left-4 bg-white p-4 rounded-2xl shadow-xl border border-white/50 backdrop-blur-sm flex items-center gap-3">
               <div className="w-12 h-12 rounded-full bg-theme-primary-light flex items-center justify-center text-theme-primary">
                 <Shield size={24} />
               </div>
               <div>
                 <p className="text-xl font-bold text-theme-text">500+</p>
                 <p className="text-xs font-medium text-theme-muted">Verified Doctors</p>
               </div>
            </div>

            {/* Bottom Stats Row */}
            <div className="absolute -bottom-6 right-4 lg:right-10 bg-white p-6 rounded-[28px] shadow-xl border border-white/50 backdrop-blur-sm flex gap-8">
               <div>
                 <p className="text-3xl font-bold text-theme-text">50+</p>
                 <p className="text-sm font-medium text-theme-muted mt-1">Cities Covered</p>
               </div>
               <div className="w-px bg-theme-primary-light"></div>
               <div>
                 <p className="text-3xl font-bold text-theme-text flex items-center gap-1">4.8 <span className="text-yellow-400 text-2xl">★</span></p>
                 <p className="text-sm font-medium text-theme-muted mt-1">Average Rating</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section (Features) */}
      <section className="py-24 px-6 lg:px-8 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side: Images/Graphics */}
            <div className="relative order-2 lg:order-1">
              <div className="bg-theme-secondary rounded-[40px] overflow-hidden relative h-[500px] lg:h-[600px] shadow-inner">
                 <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800" alt="Doctor" className="w-full h-full object-cover object-center z-10" />
                 
                 {/* Floating card */}
                 <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl w-[90%] z-20 flex justify-between items-center border border-white/50">
                    <div className="flex items-center gap-3">
                       <div className="w-12 h-12 bg-theme-primary-light rounded-full flex items-center justify-center text-theme-primary">
                         <Activity size={24} />
                       </div>
                       <div>
                         <p className="text-xl font-bold text-theme-text">265K</p>
                         <p className="text-xs text-theme-muted font-medium">Consultations</p>
                       </div>
                    </div>
                    <div className="w-px h-10 bg-theme-primary-light"></div>
                    <div className="flex items-center gap-3">
                       <div className="w-12 h-12 bg-theme-primary-light rounded-full flex items-center justify-center text-theme-primary">
                         <CheckCircle size={24} />
                       </div>
                       <div>
                         <p className="text-xl font-bold text-theme-text">96%</p>
                         <p className="text-xs text-theme-muted font-medium">Success Rate</p>
                       </div>
                    </div>
                 </div>
              </div>
            </div>

            {/* Right side: Features Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold text-theme-text mb-6">How It Works</h2>
              <p className="text-lg text-theme-muted mb-12 max-w-lg">
                Simple, fast, and secure healthcare access for everyone in Pakistan. We provide a wide range of medical services.
              </p>

              <div className="space-y-8">
                {features.slice(0, 3).map((feature, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-theme-primary-light flex items-center justify-center text-theme-primary shrink-0">
                      <feature.icon size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-theme-text mb-2">{feature.title}</h3>
                      <p className="text-theme-muted leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services/More Features Section (from original features) */}
      <section className="py-24 px-6 lg:px-8 bg-theme-bg">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-16">
             <h2 className="text-4xl md:text-5xl font-bold text-theme-text mb-6">Complete Health Solutions</h2>
             <p className="text-lg text-theme-muted max-w-2xl mx-auto">
               Embrace a seamless healthcare journey. Our platform offers everything you need to stay healthy, connected, and secure.
             </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.slice(3, 6).map((feature, i) => (
              <div key={i} className="bg-white rounded-[32px] p-8 text-left shadow-sm border border-theme-primary-light/40 hover:shadow-md transition-shadow group cursor-pointer">
                <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-theme-text mb-4">{feature.title}</h3>
                <p className="text-theme-muted leading-relaxed mb-6">{feature.desc}</p>
                <button className="flex items-center gap-2 text-theme-primary font-semibold hover:underline">
                  Learn more <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8 bg-white relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-theme-primary-light rounded-full opacity-40 -z-10 blur-[80px] -translate-y-1/2 -translate-x-1/2"></div>
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-orange-100 rounded-full opacity-50 -z-10 blur-[80px] -translate-y-1/2 translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto bg-theme-text rounded-[40px] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden shadow-xl">
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          
          <div className="relative z-10 max-w-2xl text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">Ready to get started?</h2>
            <p className="text-lg text-slate-300 mb-10">
              Join thousands of patients and doctors already using SmartDoctor across Pakistan. Treatment is Easy with us.
            </p>
            <div className="flex gap-4 justify-center md:justify-start flex-wrap">
              <button 
                onClick={() => navigate('/signup')}
                className="h-14 px-8 rounded-xl bg-theme-primary hover:bg-theme-primary/90 text-white font-semibold transition-colors shadow-lg"
              >
                Sign Up as Patient
              </button>
              <button 
                onClick={() => navigate('/signup')}
                className="h-14 px-8 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold transition-colors backdrop-blur-sm"
              >
                Join as Doctor
              </button>
            </div>
          </div>

          <div className="relative z-10 flex gap-4 mt-8 md:mt-0">
             <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-sm">
                <User size={40} className="text-white opacity-80" />
             </div>
             <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-theme-primary flex items-center justify-center border border-theme-primary/20 shadow-2xl -mt-8">
                <Users size={40} className="text-white" />
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
