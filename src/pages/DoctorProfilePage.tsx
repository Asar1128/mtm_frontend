import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { MapPin, Calendar, MessageSquare, Stethoscope, Phone, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import StarRating from '@/components/ui/StarRating';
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
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-white mb-2">Doctor not found</h2>
          <Button onClick={() => navigate('/search')}>Back to Search</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar
              src={doctor.profilePictureUrl}
              fallback={doctor.name}
              size="xl"
            />
            <div className="flex-1">
              <div className="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <h1 className="text-2xl font-bold text-white">{doctor.name}</h1>
                  <p className="text-emerald-400 font-medium">{doctor.specialization}</p>
                </div>
                <Badge variant={doctor.isAvailable ? 'success' : 'error'}>
                  {doctor.isAvailable ? 'Available Now' : 'Currently Busy'}
                </Badge>
              </div>

              <div className="flex items-center gap-1 mt-2">
                <StarRating rating={doctor.averageRating} />
                <span className="text-slate-400 text-sm">({doctor.totalRatings} reviews)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <MapPin size={16} />
                  {doctor.city}
                </div>
                {doctor.phone && (
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Phone size={16} />
                    {doctor.phone}
                  </div>
                )}
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <Stethoscope size={16} />
                  {doctor.consultationType === 'BOTH' ? 'Online & Physical' : doctor.consultationType}
                </div>
                {doctor.experienceYears > 0 && (
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Award size={16} />
                    {doctor.experienceYears} years experience
                  </div>
                )}
              </div>

              {doctor.bio && (
                <p className="mt-4 text-slate-300 text-sm leading-relaxed">{doctor.bio}</p>
              )}

              <div className="flex gap-3 mt-6">
                <Button onClick={() => setShowBookingModal(true)}>
                  <Calendar size={16} className="mr-2" /> Book Appointment
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate(`/chat?doctor=${doctor.id}`)}
                >
                  <MessageSquare size={16} className="mr-2" /> Chat
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Booking Modal */}
        <Modal
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          title="Book Appointment"
          size="lg"
        >
          <div className="space-y-5">
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Select Date</label>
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
                <label className="text-sm font-medium text-slate-300 mb-2 block">Available Slots</label>
                {slots.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {slots.map((slot, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedSlot(slot)}
                        disabled={!slot.isAvailable}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedSlot?.startTime === slot.startTime
                            ? 'bg-emerald-600 text-white'
                            : slot.isAvailable
                            ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            : 'bg-slate-800/50 text-slate-600 cursor-not-allowed'
                        }`}
                      >
                        {slot.startTime}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm">No slots available for this date</p>
                )}
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Consultation Type</label>
              <div className="flex gap-3">
                {(['ONLINE', 'PHYSICAL'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setBookingType(type)}
                    className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      bookingType === type
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {type === 'ONLINE' ? 'Video Call' : 'In-Person'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Symptoms (optional)</label>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe your symptoms..."
                className="input-field w-full resize-y min-h-[80px]"
                maxLength={500}
              />
            </div>

            <Button
              fullWidth
              onClick={handleBook}
              disabled={!selectedSlot}
            >
              Confirm Booking
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
}
