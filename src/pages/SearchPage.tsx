import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search, Filter, MapPin, Stethoscope, Calendar, MessageSquare, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import StarRating from '@/components/ui/StarRating';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { doctorApi } from '@/api/doctor.api';
import { sanitizeInput } from '@/utils/security';
import type { Doctor, DoctorSearchParams } from '@/types';

const specializationOptions = [
  { value: '', label: 'All Specializations' },
  { value: 'Cardiologist', label: 'Cardiologist' },
  { value: 'Dermatologist', label: 'Dermatologist' },
  { value: 'Orthopedic', label: 'Orthopedic' },
  { value: 'Dentist', label: 'Dentist' },
  { value: 'Neurologist', label: 'Neurologist' },
  { value: 'Pediatrician', label: 'Pediatrician' },
  { value: 'General Physician', label: 'General Physician' },
  { value: 'Gynecologist', label: 'Gynecologist' },
  { value: 'Psychiatrist', label: 'Psychiatrist' },
];

const cityOptions = [
  { value: '', label: 'All Cities' },
  { value: 'Lahore', label: 'Lahore' },
  { value: 'Karachi', label: 'Karachi' },
  { value: 'Islamabad', label: 'Islamabad' },
  { value: 'Rawalpindi', label: 'Rawalpindi' },
  { value: 'Faisalabad', label: 'Faisalabad' },
  { value: 'Peshawar', label: 'Peshawar' },
  { value: 'Multan', label: 'Multan' },
];

const typeOptions = [
  { value: '', label: 'All Types' },
  { value: 'ONLINE', label: 'Online' },
  { value: 'PHYSICAL', label: 'Physical' },
  { value: 'BOTH', label: 'Both' },
];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [specialization, setSpecialization] = useState(searchParams.get('specialization') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [consultationType, setConsultationType] = useState(searchParams.get('type') || '');
  const [isAiSearch, setIsAiSearch] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitized = sanitizeInput(query);
    setQuery(sanitized);
    setIsAiSearch(false);
    refetch();
  };

  const handleAiSearch = () => {
    const sanitized = sanitizeInput(query);
    if (!sanitized.trim()) {
      toast.info('Please enter symptoms or description first');
      return;
    }
    setQuery(sanitized);
    setIsAiSearch(true);
    refetch();
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Find a Doctor</h1>
          <p className="text-slate-400">Search by symptoms, specialization, or location</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <Input
                placeholder="Describe symptoms or search by name/specialization..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handleAiSearch}
              disabled={isLoading}
              className="hidden sm:flex items-center gap-2"
            >
              <Sparkles size={16} />
              AI Search
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden"
            >
              <Filter size={18} />
            </Button>
          </div>
        </form>

        {/* Filters */}
        <motion.div
          initial={false}
          animate={{ height: showFilters ? 'auto' : 'auto' }}
          className={`grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 ${showFilters ? '' : 'hidden sm:grid'}`}
        >
          <Select
            label="Specialization"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            options={specializationOptions}
          />
          <Select
            label="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            options={cityOptions}
          />
          <Select
            label="Consultation Type"
            value={consultationType}
            onChange={(e) => setConsultationType(e.target.value)}
            options={typeOptions}
          />
        </motion.div>

        {/* AI Search Indicator */}
        {isAiSearch && (
          <div className="mb-4 flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-4 py-2">
            <Sparkles size={16} />
            <span className="text-sm">AI-powered search results for &quot;{query}&quot;</span>
          </div>
        )}

        {/* Results */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : doctors && doctors.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {doctors.map((doctor: Doctor, i: number) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all cursor-pointer group"
                onClick={() => navigate(`/doctors/${doctor.id}`)}
              >
                <div className="flex gap-4">
                  <Avatar
                    src={doctor.profilePictureUrl}
                    fallback={doctor.name}
                    size="lg"
                    className="shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-white group-hover:text-emerald-400 transition-colors">
                          {doctor.name}
                        </h3>
                        <p className="text-sm text-emerald-400">{doctor.specialization}</p>
                      </div>
                      <Badge variant={doctor.isAvailable ? 'success' : 'error'}>
                        {doctor.isAvailable ? 'Available' : 'Busy'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-slate-400 text-sm mt-1">
                      <MapPin size={14} />
                      <span className="truncate">{doctor.city}</span>
                    </div>
                    <div className="mt-2">
                      <StarRating rating={doctor.averageRating} size="sm" />
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <Badge variant="outline">
                        {doctor.consultationType === 'BOTH' ? 'Online & Physical' : doctor.consultationType}
                      </Badge>
                      {doctor.experienceYears > 0 && (
                        <Badge variant="outline">{doctor.experienceYears}+ years exp</Badge>
                      )}
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/doctors/${doctor.id}`);
                        }}
                      >
                        <Calendar size={14} className="mr-1" /> Book
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/chat?doctor=${doctor.id}`);
                        }}
                      >
                        <MessageSquare size={14} className="mr-1" /> Chat
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Stethoscope className="mx-auto text-slate-600 mb-4" size={48} />
            <h3 className="text-lg font-medium text-white mb-2">No doctors found</h3>
            <p className="text-slate-400">Try adjusting your search criteria or use AI search</p>
          </div>
        )}
      </div>
    </div>
  );
}
