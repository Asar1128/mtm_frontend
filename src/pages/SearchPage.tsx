import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, Bell, Calendar, MapPin, Search, SlidersHorizontal, Heart, ArrowRight, Loader2, Stethoscope, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { doctorApi } from '@/api/doctor.api';
import { sanitizeInput } from '@/utils/security';
import type { Doctor, DoctorSearchParams } from '@/types';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [specialization, setSpecialization] = useState(searchParams.get('specialization') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [consultationType, setConsultationType] = useState(searchParams.get('type') || '');
  const [isAiSearch, setIsAiSearch] = useState(false);

  const searchDoctors = useCallback(async () => {
    const params: DoctorSearchParams = {};
    if (specialization) params.specialization = specialization;
    if (city) params.city = city;
    if (consultationType) params.consultationType = consultationType as any;

    if (isAiSearch && query.trim()) {
      const res = await doctorApi.aiSearch(query);
      return res.data.data?.doctors || [];
    } else {
      const res = await doctorApi.search(params);
      return res.data.data?.doctors || [];
    }
  }, [specialization, city, consultationType, isAiSearch, query]);

  const { data: doctors, isLoading, refetch } = useQuery({
    queryKey: ['doctors', specialization, city, consultationType, isAiSearch, query],
    queryFn: searchDoctors,
  });

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (specialization) params.set('specialization', specialization);
    if (city) params.set('city', city);
    if (consultationType) params.set('type', consultationType);
    setSearchParams(params);
  }, [query, specialization, city, consultationType, setSearchParams]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const sanitized = sanitizeInput(query);
    setQuery(sanitized);
    setIsAiSearch(false);
    refetch();
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text font-sans flex flex-col relative overflow-hidden pt-24 pb-12">
      {/* Top Navigation */}
      <div className="px-6 py-2 flex items-center justify-between max-w-4xl mx-auto w-full z-10">
        <button onClick={() => navigate(-1)} className="w-12 h-12 rounded-full bg-theme-primary-light/50 hover:bg-theme-primary-light flex items-center justify-center text-theme-text transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-medium text-theme-text">Explore Doctor's</h1>
        <div className="flex gap-3">
          <button className="w-12 h-12 rounded-full bg-theme-primary-light/50 hover:bg-theme-primary-light flex items-center justify-center text-theme-text transition-colors">
            <Bell size={22} className="text-theme-text" />
          </button>
          <button className="w-12 h-12 rounded-full bg-theme-primary-light/50 hover:bg-theme-primary-light flex items-center justify-center text-theme-text transition-colors">
            <Calendar size={22} className="text-theme-text" />
          </button>
        </div>
      </div>

      <div className="px-6 max-w-4xl mx-auto w-full z-10">
        {/* Header Text */}
        <div className="mb-6">
          <h2 className="text-[34px] leading-[1.1] font-medium tracking-tight text-theme-text">
            The right Doctor, for<br />your needs. <span className="inline-block text-yellow-400">✨</span>
          </h2>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 relative bg-white/60 rounded-2xl flex items-center px-4 h-14 border border-theme-primary-light/30 shadow-sm">
            <Search className="text-theme-muted shrink-0" size={20} />
            <input
              type="text"
              placeholder="Search by Doctor's..."
              className="bg-transparent border-none outline-none w-full px-3 text-theme-text placeholder:text-theme-muted font-medium"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <button className="h-14 w-14 rounded-2xl bg-theme-primary-light/70 hover:bg-theme-primary-light flex items-center justify-center text-theme-text shrink-0 shadow-sm transition-colors" onClick={() => handleSearch()}>
            <MapPin size={22} />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-3 overflow-x-auto hide-scrollbar mb-8 pb-1">
          <button className="h-12 w-16 rounded-xl bg-orange-200/80 text-orange-900 flex items-center justify-center shrink-0 shadow-sm hover:bg-orange-300/80 transition-colors">
            <SlidersHorizontal size={20} />
          </button>
          {['General Visits', 'Specialist Visits', 'Medical Test'].map((tab) => (
            <button key={tab} className="h-12 px-5 rounded-xl bg-theme-secondary/70 border border-theme-primary-light/20 text-theme-text font-medium text-sm shrink-0 whitespace-nowrap shadow-sm hover:bg-theme-secondary transition-colors">
              {tab}
            </button>
          ))}
        </div>

        {/* AI Search Indicator */}
        {isAiSearch && (
          <div className="mb-6 flex items-center gap-2 text-theme-primary bg-theme-primary-light border border-theme-primary/20 rounded-xl px-4 py-3 shadow-sm">
            <Sparkles size={18} />
            <span className="text-sm font-medium">AI-powered search results for &quot;{query}&quot;</span>
          </div>
        )}

        {/* Results */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : doctors && doctors.length > 0 ? (
          <div className="space-y-6 mb-10">
            {doctors.map((doctor: Doctor, i: number) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-theme-card-blue rounded-[36px] p-6 pb-8 relative overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow group"
                onClick={() => navigate(`/doctors/${doctor.id}`)}
              >
                {/* Doctor Image Background or Element */}
                <div className="absolute right-0 bottom-0 w-[55%] h-full z-0 flex items-end justify-end pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-theme-card-blue via-transparent to-transparent z-10"></div>
                  <img src={doctor.profilePictureUrl || "https://ui-avatars.com/api/?name=Doctor+Marcus&background=random"} alt={doctor.name} className="w-full h-full object-cover object-top opacity-90 rounded-br-[36px] mix-blend-multiply" />
                </div>
                
                <div className="relative z-10 flex flex-col h-full w-[65%]">
                  <div className="mb-6">
                    <h3 className="text-[26px] font-medium text-theme-text leading-tight mb-1">{doctor.name}</h3>
                    <p className="text-theme-muted text-sm">{doctor.specialization}</p>
                  </div>

                  <div className="mb-8">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-theme-primary-light/80 rounded-lg text-theme-primary text-xs font-semibold mb-3 backdrop-blur-sm">
                      <Calendar size={14} /> 05 Feb 2026
                    </div>
                    <p className="text-[22px] font-medium text-theme-text leading-snug">Clinic Visit<br />Appointment</p>
                  </div>

                  <button className="w-full bg-white/50 backdrop-blur-md border border-white text-theme-text font-medium py-4 px-5 rounded-2xl flex items-center justify-between hover:bg-white/70 transition-colors shadow-sm relative z-20" onClick={(e) => { e.stopPropagation(); navigate(`/doctors/${doctor.id}`); }}>
                    Book An Appointment
                    <div className="w-7 h-7 rounded-full border border-theme-text flex items-center justify-center shrink-0">
                      <ArrowRight size={16} />
                    </div>
                  </button>
                </div>
                
                {/* Favorite Button top right */}
                <button className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center text-theme-text shadow-sm z-20 hover:scale-105 transition-transform" onClick={(e) => { e.stopPropagation(); }}>
                  <Heart size={22} className="text-theme-text" />
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-theme-card rounded-[36px] shadow-sm mb-10">
            <Stethoscope className="mx-auto text-theme-muted mb-4" size={48} />
            <h3 className="text-lg font-medium text-theme-text mb-2">No doctors found</h3>
            <p className="text-theme-muted">Try adjusting your search criteria</p>
          </div>
        )}

        {/* Complete Health Solutions Section */}
        <div className="mt-4 mb-8">
          <h3 className="text-[22px] font-medium text-theme-text mb-5">Complete Health Solutions.</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#f8f9fc] border border-theme-primary-light/40 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-14 h-14 bg-[#e2e8f0] rounded-[20px] mb-5 flex items-center justify-center text-[#64748b]">
                {/* Lungs icon */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2"/><path d="M5.5 19a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2z"/><path d="M18.5 19a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2z"/></svg>
              </div>
              <h4 className="text-lg font-medium text-theme-text mb-1">Pulmonology</h4>
              <p className="text-[13px] text-theme-muted">12 doctor's available</p>
            </div>
            
            <div className="bg-[#fff9f0] border border-[#fff4e5] rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-14 h-14 bg-[#ffeeda] rounded-[20px] mb-5 flex items-center justify-center text-[#f59e0b]">
                {/* Bone icon */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M18 6l-3.5 3.5"/><path d="M6 18l3.5-3.5"/><path d="M6 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M18 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/></svg>
              </div>
              <h4 className="text-lg font-medium text-theme-text mb-1">Orthopedics</h4>
              <p className="text-[13px] text-theme-muted">17 doctor's available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
