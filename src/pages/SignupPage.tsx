import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { validateEmail, validatePassword, RateLimiter } from '@/utils/security';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['PATIENT', 'DOCTOR']),
  phone: z.string().optional(),
  city: z.string().optional(),
});

type RegisterForm = z.infer<typeof registerSchema>;

const roleOptions = [
  { value: 'PATIENT', label: 'Patient' },
  { value: 'DOCTOR', label: 'Doctor' },
];

const rateLimiter = new RateLimiter(3, 60000);

export default function SignupPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'PATIENT',
    },
  });

  const onSubmit = async (data: RegisterForm) => {
    if (!rateLimiter.canProceed('register')) {
      const remaining = Math.ceil(rateLimiter.getRemainingTime('register') / 1000);
      toast.error(`Too many attempts. Please try again in ${remaining} seconds.`);
      return;
    }

    if (!validateEmail(data.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (!validatePassword(data.password)) {
      toast.error('Password must contain uppercase, lowercase, and number');
      return;
    }

    rateLimiter.recordAttempt('register');
    setIsLoading(true);

    try {
      await registerUser(data);
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-theme-bg py-12 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-theme-text mb-2">Create Account</h1>
          <p className="text-theme-muted font-medium">Join SmartDoctor as a patient or doctor</p>
        </div>

        <div className="bg-white border border-theme-primary-light/50 rounded-3xl p-8 shadow-xl shadow-theme-primary-light/20">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" autoComplete="on">
            <Input
              label="Full Name"
              placeholder="John Doe"
              {...register('name')}
              error={errors.name?.message}
              autoComplete="name"
            />

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              error={errors.email?.message}
              autoComplete="email"
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Min 8 chars, uppercase, lowercase, number"
                {...register('password')}
                error={errors.password?.message}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-theme-muted hover:text-theme-primary transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Select
              label="I am a"
              {...register('role')}
              error={errors.role?.message}
              options={roleOptions}
            />

            <Input
              label="Phone (optional)"
              type="tel"
              placeholder="+92 300 1234567"
              {...register('phone')}
              error={errors.phone?.message}
              autoComplete="tel"
            />

            <Input
              label="City (optional)"
              placeholder="Lahore, Karachi, Islamabad..."
              {...register('city')}
              error={errors.city?.message}
              autoComplete="address-level2"
            />

            <Button type="submit" fullWidth loading={isLoading} className="mt-2 flex items-center justify-center gap-2">
              <UserPlus size={16} /> Create Account
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm font-medium text-theme-muted">
              Already have an account?{' '}
              <Link to="/login" className="text-theme-primary hover:underline font-bold transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
