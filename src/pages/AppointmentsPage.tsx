import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Video, X, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { appointmentApi } from '@/api/appointment.api';
import { useAuth } from '@/context/AuthContext';
import type { Appointment } from '@/types';

const statusConfig = {
  PENDING: { variant: 'warning' as const, label: 'Pending' },
  CONFIRMED: { variant: 'success' as const, label: 'Confirmed' },
  CANCELLED: { variant: 'error' as const, label: 'Cancelled' },
  COMPLETED: { variant: 'default' as const, label: 'Completed' },
  NO_SHOW: { variant: 'error' as const, label: 'No Show' },
};

export default function AppointmentsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [cancelModal, setCancelModal] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [isCancelling, setIsCancelling] = useState(false);

  const { data: appointments, isLoading } = useQuery({
    queryKey: ['appointments'],
    queryFn: () => appointmentApi.getMyAppointments().then((res) => res.data.data!),
  });

  const handleCancel = async () => {
    if (!cancelModal) return;
    setIsCancelling(true);
    try {
      await appointmentApi.cancel(cancelModal, cancelReason);
      toast.success('Appointment cancelled');
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      setCancelModal(null);
      setCancelReason('');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to cancel');
    } finally {
      setIsCancelling(false);
    }
  };

  const handleConfirm = async (id: string) => {
    try {
      await appointmentApi.updateStatus(id, { status: 'CONFIRMED' });
      toast.success('Appointment confirmed');
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to confirm');
    }
  };

  const handleComplete = async (id: string) => {
    try {
      await appointmentApi.updateStatus(id, { status: 'COMPLETED' });
      toast.success('Appointment marked as completed');
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to complete');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const upcoming = appointments?.filter((a) => ['PENDING', 'CONFIRMED'].includes(a.status)) || [];
  const past = appointments?.filter((a) => ['CANCELLED', 'COMPLETED', 'NO_SHOW'].includes(a.status)) || [];

  const AppointmentCard = ({ appointment }: { appointment: Appointment }) => {
    const isDoctor = user?.role === 'DOCTOR';
    const otherParty = isDoctor ? appointment.patient : appointment.doctor;
    const config = statusConfig[appointment.status];

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5"
      >
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={config.variant}>{config.label}</Badge>
              <Badge variant="outline">
                {appointment.consultationType === 'ONLINE' ? (
                  <span className="flex items-center gap-1"><Video size={12} /> Video</span>
                ) : (
                  <span className="flex items-center gap-1"><MapPin size={12} /> Physical</span>
                )}
              </Badge>
            </div>
            <h3 className="font-semibold text-white">
              {isDoctor ? `Patient: ${otherParty?.name || 'Unknown'}` : `Dr. ${otherParty?.name || 'Unknown'}`}
            </h3>
            {!isDoctor && otherParty && (
              <p className="text-sm text-emerald-400">{(otherParty as any).specialization}</p>
            )}
            <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-400">
              <span className="flex items-center gap-1">
                <Calendar size={14} /> {appointment.appointmentDate}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} /> {appointment.startTime} - {appointment.endTime}
              </span>
            </div>
            {appointment.symptoms && (
              <p className="text-sm text-slate-500 mt-2">Symptoms: {appointment.symptoms}</p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            {appointment.status === 'PENDING' && isDoctor && (
              <Button size="sm" onClick={() => handleConfirm(appointment.id)}>
                <CheckCircle size={14} className="mr-1" /> Confirm
              </Button>
            )}
            {appointment.status === 'CONFIRMED' && isDoctor && (
              <Button size="sm" onClick={() => handleComplete(appointment.id)}>
                <CheckCircle size={14} className="mr-1" /> Complete
              </Button>
            )}
            {['PENDING', 'CONFIRMED'].includes(appointment.status) && (
              <Button
                size="sm"
                variant="danger"
                onClick={() => setCancelModal(appointment.id)}
              >
                <X size={14} className="mr-1" /> Cancel
              </Button>
            )}
            {appointment.status === 'COMPLETED' && !isDoctor && (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => navigate(`/rate/${appointment.id}`)}
              >
                Rate Doctor
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">My Appointments</h1>
          {user?.role === 'PATIENT' && (
            <Button onClick={() => navigate('/search')}>
              <Calendar size={16} className="mr-2" /> Book New
            </Button>
          )}
        </div>

        {/* Upcoming */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Clock size={18} className="text-emerald-400" />
            Upcoming ({upcoming.length})
          </h2>
          {upcoming.length > 0 ? (
            <div className="space-y-3">
              {upcoming.map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-slate-900/30 border border-slate-800 rounded-2xl">
              <Calendar className="mx-auto text-slate-600 mb-2" size={32} />
              <p className="text-slate-500">No upcoming appointments</p>
            </div>
          )}
        </div>

        {/* Past */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <CheckCircle size={18} className="text-slate-400" />
            History ({past.length})
          </h2>
          {past.length > 0 ? (
            <div className="space-y-3">
              {past.map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-slate-900/30 border border-slate-800 rounded-2xl">
              <AlertCircle className="mx-auto text-slate-600 mb-2" size={32} />
              <p className="text-slate-500">No past appointments</p>
            </div>
          )}
        </div>

        {/* Cancel Modal */}
        <Modal
          isOpen={!!cancelModal}
          onClose={() => { setCancelModal(null); setCancelReason(''); }}
          title="Cancel Appointment"
        >
          <div className="space-y-4">
            <p className="text-slate-300">Are you sure you want to cancel this appointment?</p>
            <div>
              <label className="text-sm font-medium text-slate-300 mb-1 block">Reason (optional)</label>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Please provide a reason..."
                className="input-field w-full resize-y min-h-[80px]"
                maxLength={200}
              />
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => { setCancelModal(null); setCancelReason(''); }}
              >
                Keep Appointment
              </Button>
              <Button
                variant="danger"
                fullWidth
                onClick={handleCancel}
                loading={isCancelling}
              >
                Cancel Appointment
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
