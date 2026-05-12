import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { patientApi } from '@/api/patient.api';
import type { DoctorAvailability } from '@/types';

const daysOfWeek = [
  { value: 0, label: 'Monday' },
  { value: 1, label: 'Tuesday' },
  { value: 2, label: 'Wednesday' },
  { value: 3, label: 'Thursday' },
  { value: 4, label: 'Friday' },
  { value: 5, label: 'Saturday' },
  { value: 6, label: 'Sunday' },
];

const typeOptions = [
  { value: 'ONLINE', label: 'Online' },
  { value: 'PHYSICAL', label: 'Physical' },
  { value: 'BOTH', label: 'Both' },
];

const defaultSlot: Omit<DoctorAvailability, 'id' | 'doctorId'> = {
  dayOfWeek: 0,
  startTime: '09:00',
  endTime: '17:00',
  slotDurationMinutes: 30,
  consultationType: 'BOTH',
  isActive: true,
};

export default function DoctorAvailabilityPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [slots, setSlots] = useState<Omit<DoctorAvailability, 'id' | 'doctorId'>[]>([defaultSlot]);

  const { data: existingSlots, isLoading } = useQuery({
    queryKey: ['doctor-availability'],
    queryFn: () => patientApi.getAvailability().then((res) => res.data.data!),
  });

  useState(() => {
    if (existingSlots && existingSlots.length > 0) {
      setSlots(existingSlots.map((s) => ({
        dayOfWeek: s.dayOfWeek,
        startTime: s.startTime,
        endTime: s.endTime,
        slotDurationMinutes: s.slotDurationMinutes,
        consultationType: s.consultationType,
        isActive: s.isActive,
      })));
    }
  });

  const updateMutation = useMutation({
    mutationFn: (data: Omit<DoctorAvailability, 'id' | 'doctorId'>[]) =>
      patientApi.updateAvailability(data as DoctorAvailability[]),
    onSuccess: () => {
      toast.success('Availability updated');
      queryClient.invalidateQueries({ queryKey: ['doctor-availability'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update');
    },
  });

  const addSlot = () => {
    setSlots([...slots, { ...defaultSlot }]);
  };

  const removeSlot = (index: number) => {
    setSlots(slots.filter((_, i) => i !== index));
  };

  const updateSlot = (index: number, field: keyof typeof defaultSlot, value: any) => {
    const newSlots = [...slots];
    newSlots[index] = { ...newSlots[index], [field]: value };
    setSlots(newSlots);
  };

  const handleSave = () => {
    updateMutation.mutate(slots);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-theme-text mb-2">Availability Schedule</h1>
              <p className="text-theme-muted font-medium">Set your weekly availability for appointments</p>
            </div>
            <Button onClick={addSlot}>
              <Plus size={16} className="mr-2" /> Add Slot
            </Button>
          </div>

          <div className="space-y-4">
            {slots.map((slot, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-theme-primary-light/50 rounded-[32px] p-8 shadow-sm mb-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-end">
                  <Select
                    label="Day"
                    value={slot.dayOfWeek.toString()}
                    onChange={(e) => updateSlot(index, 'dayOfWeek', parseInt(e.target.value))}
                    options={daysOfWeek.map((d) => ({ value: d.value.toString(), label: d.label }))}
                  />
                  <div>
                    <label className="text-sm font-semibold text-theme-text mb-2 block">Start Time</label>
                    <input
                      type="time"
                      value={slot.startTime}
                      onChange={(e) => updateSlot(index, 'startTime', e.target.value)}
                      className="input-field w-full"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-theme-text mb-2 block">End Time</label>
                    <input
                      type="time"
                      value={slot.endTime}
                      onChange={(e) => updateSlot(index, 'endTime', e.target.value)}
                      className="input-field w-full"
                    />
                  </div>
                  <Select
                    label="Type"
                    value={slot.consultationType}
                    onChange={(e) => updateSlot(index, 'consultationType', e.target.value)}
                    options={typeOptions}
                  />
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="text-sm font-semibold text-theme-text mb-2 block">Duration (min)</label>
                      <select
                        value={slot.slotDurationMinutes}
                        onChange={(e) => updateSlot(index, 'slotDurationMinutes', parseInt(e.target.value))}
                        className="input-field w-full"
                      >
                        {[15, 30, 45, 60].map((m) => (
                          <option key={m} value={m}>{m} min</option>
                        ))}
                      </select>
                    </div>
                    <button
                      onClick={() => removeSlot(index)}
                      className="p-3.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-500 hover:text-red-600 transition-colors self-end"
                      aria-label="Remove slot"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex gap-3 mt-8">
            <Button onClick={handleSave} loading={updateMutation.isPending}>
              <Calendar size={16} className="mr-2" /> Save Schedule
            </Button>
            <Button variant="secondary" onClick={() => navigate('/doctor/dashboard')}>
              Cancel
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
