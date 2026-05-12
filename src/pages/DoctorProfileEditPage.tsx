import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { User, Save, Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { doctorApi } from '@/api/doctor.api';
import { patientApi } from '@/api/patient.api';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  specialization: z.string().min(1, 'Specialization is required'),
  city: z.string().min(1, 'City is required'),
  address: z.string().optional(),
  consultationType: z.enum(['ONLINE', 'PHYSICAL', 'BOTH']),
  experienceYears: z.coerce.number().min(0, 'Experience must be 0 or more'),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  phone: z.string().optional(),
});

type ProfileForm = z.infer<typeof profileSchema>;

const specializationOptions = [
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

const typeOptions = [
  { value: 'ONLINE', label: 'Online Only' },
  { value: 'PHYSICAL', label: 'Physical Only' },
  { value: 'BOTH', label: 'Both Online & Physical' },
];

export default function DoctorProfileEditPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [profileImage, setProfileImage] = useState<File | null>(null);

  const { isLoading } = useQuery({
    queryKey: ['doctor-profile'],
    queryFn: async () => {
      // Try to get existing profile, if 404 create one
      try {
        const res = await patientApi.getProfile();
        return res.data.data;
      } catch {
        return null;
      }
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: '',
      specialization: '',
      city: '',
      address: '',
      consultationType: 'BOTH',
      experienceYears: 0,
      bio: '',
      phone: '',
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: ProfileForm) => doctorApi.updateProfile(data as any),
    onSuccess: () => {
      toast.success('Profile updated successfully');
      queryClient.invalidateQueries({ queryKey: ['doctor-profile'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    },
  });

  const uploadMutation = useMutation({
    mutationFn: (file: File) => doctorApi.uploadProfilePicture(file),
    onSuccess: () => {
      toast.success('Profile picture updated');
      queryClient.invalidateQueries({ queryKey: ['doctor-profile'] });
    },
  });

  const onSubmit = (data: ProfileForm) => {
    updateMutation.mutate(data);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image must be less than 5MB');
        return;
      }
      setProfileImage(file);
      uploadMutation.mutate(file);
    }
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
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-theme-text mb-2">Doctor Profile</h1>
          <p className="text-theme-muted font-medium mb-8">Manage your professional information</p>

          <div className="bg-white border border-theme-primary-light/50 rounded-[32px] p-8 shadow-sm">
            {/* Profile Image */}
            <div className="flex items-center gap-6 mb-10">
              <div className="w-24 h-24 rounded-full bg-theme-bg flex items-center justify-center overflow-hidden border border-theme-primary-light/50 shadow-inner">
                {profileImage ? (
                  <img
                    src={URL.createObjectURL(profileImage)}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={36} className="text-theme-muted/50" />
                )}
              </div>
              <div>
                <label className="cursor-pointer inline-flex">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <span className="bg-theme-bg hover:bg-theme-bg-secondary text-theme-text text-sm font-medium px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors border border-theme-primary-light/50 cursor-pointer">
                    <Upload size={16} className="text-theme-primary" /> Upload Photo
                  </span>
                </label>
                <p className="text-xs font-medium text-theme-muted mt-2">JPG, PNG up to 5MB</p>
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit)(e); }} className="space-y-5">
              <Input
                label="Full Name"
                placeholder="Dr. Ahmad Khan"
                {...register('name')}
                error={errors.name?.message}
              />

              <Select
                label="Specialization"
                {...register('specialization')}
                error={errors.specialization?.message}
                options={specializationOptions}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="City"
                  placeholder="Lahore"
                  {...register('city')}
                  error={errors.city?.message}
                />
                <Input
                  label="Phone"
                  placeholder="+92 300 1234567"
                  {...register('phone')}
                  error={errors.phone?.message}
                />
              </div>

              <Input
                label="Clinic Address"
                placeholder="123 Main Street, Gulberg"
                {...register('address')}
                error={errors.address?.message}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Consultation Type"
                  {...register('consultationType')}
                  error={errors.consultationType?.message}
                  options={typeOptions}
                />
                <Input
                  label="Years of Experience"
                  type="number"
                  placeholder="5"
                  {...register('experienceYears')}
                  error={errors.experienceYears?.message}
                />
              </div>

              <Textarea
                label="Bio"
                placeholder="Tell patients about your experience and expertise..."
                {...register('bio')}
                error={errors.bio?.message}
                helperText="Max 500 characters"
                rows={4}
              />

              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  loading={updateMutation.isPending}
                  className="flex items-center gap-2"
                >
                  <Save size={16} /> Save Profile
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => navigate('/doctor/dashboard')}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
