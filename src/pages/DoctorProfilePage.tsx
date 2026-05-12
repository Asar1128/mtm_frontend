import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, Heart, Calendar, ShieldCheck, Phone, Mail, Briefcase, BookOpen, Trophy, Smile, Star, MessageSquare, DollarSign, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { doctorApi } from '@/api/doctor.api';
import { appointmentApi } from '@/api/appointment.api';
import { useAuth } from '@/context/AuthContext';
import type { TimeSlot } from '@/types';

export default function DoctorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [symptoms, setSymptoms] = useState('');
  const [bookingType, setBookingType] = useState<'ONLINE' | 'PHYSICAL'>('ONLINE');

  const { data: doctor, isLoading } = useQuery({
    queryKey: ['doctor', id],
    queryFn: () => doctorApi.getById(id!).then((res) => res.data.data!),
    enabled: !!id,
  });

  const { data: slots } = useQuery({
    queryKey: ['availability', id, selectedDate],
    queryFn: () => doctorApi.getAvailability(id!, selectedDate).then((res) => res.data.data!),
    enabled: !!id && !!selectedDate,
  });

  const handleBook = async () => {
    if (!isAuthenticated) {
      toast.info('Please login to book an appointment');
      navigate('/login');
      return;
    }
    if (!selectedSlot || !selectedDate) return;

    try {
      await appointmentApi.book({
        doctorId: id!,
        appointmentDate: selectedDate,
        startTime: selectedSlot.startTime,
        endTime: selectedSlot.endTime,
        consultationType: bookingType,
        symptoms: symptoms || undefined,
      });
      toast.success('Appointment booked successfully!');
      setShowBookingModal(false);
      navigate('/appointments');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to book appointment');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-theme-bg">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-theme-bg">
        <div className="text-center">
          <h2 className="text-xl font-bold text-theme-text mb-2">Doctor not found</h2>
          <Button onClick={() => navigate('/search')}>Back to Search</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text font-sans flex flex-col relative overflow-hidden">
      {/* Background circle effect */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-theme-primary-light rounded-full opacity-40 -z-10 blur-[80px] translate-x-1/3 -translate-y-1/3"></div>
      
      {/* Top Navigation */}
      <div className="px-6 py-6 flex items-center justify-between max-w-4xl mx-auto w-full z-10">
        <button onClick={() => navigate(-1)} className="w-12 h-12 rounded-full bg-theme-primary-light/50 hover:bg-theme-primary-light flex items-center justify-center text-theme-text transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-medium text-theme-text">Doctor Details</h1>
        <div className="flex gap-4">
          <button className="w-12 h-12 rounded-full bg-theme-primary-light/50 hover:bg-theme-primary-light flex items-center justify-center text-theme-text transition-colors">
            <Heart size={22} className="text-theme-text" />
          </button>
          <button className="w-12 h-12 rounded-full bg-theme-primary-light/50 hover:bg-theme-primary-light flex items-center justify-center text-theme-text transition-colors" onClick={() => setShowBookingModal(true)}>
            <Calendar size={22} className="text-theme-text" />
          </button>
        </div>
      </div>

      {/* Doctor Hero Section */}
      <div className="max-w-4xl mx-auto w-full px-6 pt-4 pb-8 flex flex-col md:flex-row items-center md:items-start gap-8 z-10 relative">
        <div className="w-full md:w-1/3 flex justify-center relative">
          <div className="absolute inset-0 bg-theme-primary-light rounded-full scale-110 -z-10"></div>
          <img src={doctor.profilePictureUrl || "https://ui-avatars.com/api/?name=Doctor+Marcus&background=random"} alt={doctor.name} className="w-64 h-64 object-cover object-top rounded-full shadow-md" />
        </div>

        <div className="w-full md:w-2/3 flex flex-col items-center md:items-start text-center md:text-left pt-4">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-theme-primary-light text-theme-primary text-xs font-semibold rounded-lg mb-4">
            <ShieldCheck size={14} />
            {doctor.specialization}
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-theme-text mb-2 flex items-center justify-center md:justify-start gap-2">
            {doctor.name}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-theme-primary -mt-4 animate-pulse">
               <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" fill="currentColor"/>
            </svg>
          </h2>
          
          <p className="text-theme-muted text-sm md:text-base mb-6 max-w-xs leading-relaxed">
            MBBS, FCPS, FRCP (CA), FCCP (USA). 
          </p>

          <div className="flex gap-4">
            <button className="w-14 h-14 rounded-full bg-theme-primary-light flex items-center justify-center text-theme-primary shadow-sm hover:scale-105 transition-transform" onClick={() => doctor.phone && window.open(`tel:${doctor.phone}`)}>
              <Phone size={22} />
            </button>
            <button className="w-14 h-14 rounded-full bg-theme-primary-light flex items-center justify-center text-theme-text shadow-sm hover:scale-105 transition-transform" onClick={() => doctor.email && window.open(`mailto:${doctor.email}`)}>
              <Mail size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Doctor Information Section */}
      <div className="bg-theme-secondary rounded-t-[40px] border-t border-theme-primary-light px-6 py-10 md:px-12 md:py-12 flex-1 relative z-10 bg-grid-pattern shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-medium text-theme-text mb-6">Doctor Information</h3>
          
          {/* 3 cards row */}
          <div className="grid grid-cols-3 gap-3 md:gap-6 mb-4">
            <div className="bg-theme-card rounded-3xl p-5 flex flex-col items-center justify-center text-center shadow-sm">
               <Briefcase size={26} className="text-theme-primary mb-3" />
               <span className="font-bold text-theme-text text-lg">{doctor.experienceYears} Years</span>
               <span className="text-xs text-theme-muted mt-1">Experience</span>
            </div>
            <div className="bg-theme-card rounded-3xl p-5 flex flex-col items-center justify-center text-center shadow-sm">
               <BookOpen size={26} className="text-theme-primary mb-3" />
               <span className="font-bold text-theme-text text-lg">27+</span>
               <span className="text-xs text-theme-muted mt-1">Global degree</span>
            </div>
            <div className="bg-theme-card rounded-3xl p-5 flex flex-col items-center justify-center text-center shadow-sm">
               <Trophy size={26} className="text-theme-primary mb-3" />
               <span className="font-bold text-theme-text text-lg">35+</span>
               <span className="text-xs text-theme-muted mt-1">Awards</span>
            </div>
          </div>

          {/* Wide Rating Card */}
          <div className="bg-theme-card-blue rounded-3xl p-6 mb-4 flex items-center justify-between shadow-sm">
             <div className="flex flex-col items-center flex-1 border-r border-theme-primary-light/50">
               <div className="flex items-center gap-1.5 mb-1 text-theme-primary">
                  <Smile size={20} />
                  <span className="font-bold text-theme-text text-xl">95%</span>
               </div>
               <span className="text-xs text-theme-muted font-medium">Succeed</span>
             </div>
             <div className="flex flex-col items-center flex-1 border-r border-theme-primary-light/50">
               <div className="flex items-center gap-1.5 mb-1 text-theme-primary">
                  <Star size={20} />
                  <span className="font-bold text-theme-text text-xl">{doctor.averageRating || '4.8'}</span>
               </div>
               <span className="text-xs text-theme-muted font-medium">Ratings</span>
             </div>
             <div className="flex flex-col items-center flex-1">
               <div className="flex items-center gap-1.5 mb-1 text-theme-primary">
                  <MessageSquare size={20} />
                  <span className="font-bold text-theme-text text-xl">{doctor.totalRatings > 100 ? '100+' : doctor.totalRatings}+</span>
               </div>
               <span className="text-xs text-theme-muted font-medium">Reviews</span>
             </div>
          </div>

          {/* 2 cards row */}
          <div className="grid grid-cols-2 gap-3 md:gap-6 mb-10">
            <div className="bg-theme-card rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm">
               <DollarSign size={26} className="text-theme-primary mb-3" />
               <span className="font-bold text-theme-text text-xl">$145</span>
               <span className="text-xs text-theme-muted mt-1.5">Every Session Fees</span>
            </div>
            <div className="bg-theme-card rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm">
               <Clock size={26} className="text-theme-primary mb-3" />
               <span className="font-bold text-theme-text text-xl">1+ Hours</span>
               <span className="text-xs text-theme-muted mt-1.5">Avg. Time Session</span>
            </div>
          </div>

          <h3 className="text-xl font-medium text-theme-text mb-4">Doctor Achievements</h3>
          <div className="flex gap-4 overflow-x-auto pb-6 hide-scrollbar">
             <div className="min-w-[240px] h-36 bg-theme-card rounded-2xl border border-theme-primary-light flex items-center justify-center p-2 shadow-sm shrink-0">
                <div className="w-full h-full border-2 border-dashed border-theme-primary-light rounded-xl flex items-center justify-center text-theme-muted text-sm bg-theme-bg">Certificate 1</div>
             </div>
             <div className="min-w-[240px] h-36 bg-theme-card rounded-2xl border border-theme-primary-light flex items-center justify-center p-2 shadow-sm shrink-0">
                <div className="w-full h-full border-2 border-dashed border-theme-primary-light rounded-xl flex items-center justify-center text-theme-muted text-sm bg-theme-bg">Certificate 2</div>
             </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title="Book Appointment"
        size="lg"
      >
        <div className="space-y-5 bg-theme-bg p-2 rounded-xl text-theme-text">
          <div>
            <label className="text-sm font-medium text-theme-text mb-2 block">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setSelectedSlot(null);
              }}
              className="input-field w-full"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {selectedDate && slots && (
            <div>
              <label className="text-sm font-medium text-theme-text mb-2 block">Available Slots</label>
              {slots.length > 0 ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {slots.map((slot, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSlot(slot)}
                      disabled={!slot.isAvailable}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedSlot?.startTime === slot.startTime
                          ? 'bg-theme-primary text-white'
                          : slot.isAvailable
                          ? 'bg-theme-card border border-theme-primary-light text-theme-text hover:bg-theme-primary-light'
                          : 'bg-theme-bg border border-theme-primary-light/50 text-theme-muted cursor-not-allowed'
                      }`}
                    >
                      {slot.startTime}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-theme-muted text-sm">No slots available for this date</p>
              )}
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-theme-text mb-2 block">Consultation Type</label>
            <div className="flex gap-3">
              {(['ONLINE', 'PHYSICAL'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setBookingType(type)}
                  className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                    bookingType === type
                      ? 'bg-theme-primary text-white border-theme-primary'
                      : 'bg-theme-card text-theme-text border-theme-primary-light hover:bg-theme-primary-light'
                  }`}
                >
                  {type === 'ONLINE' ? 'Video Call' : 'In-Person'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-theme-text mb-2 block">Symptoms (optional)</label>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Describe your symptoms..."
              className="input-field w-full resize-y min-h-[80px]"
              maxLength={500}
            />
          </div>

          <button
            className={`w-full py-3 rounded-xl font-semibold transition-all ${!selectedSlot ? 'bg-theme-primary-light text-theme-muted cursor-not-allowed' : 'bg-theme-primary text-white hover:bg-theme-primary/90 shadow-lg shadow-theme-primary/30'}`}
            onClick={handleBook}
            disabled={!selectedSlot}
          >
            Confirm Booking
          </button>
        </div>
      </Modal>
    </div>
  );
}
