import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { validateEmail, RateLimiter } from '@/utils/security';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginForm = z.infer<typeof loginSchema>;

const rateLimiter = new RateLimiter(5, 60000);

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    if (!rateLimiter.canProceed('login')) {
      const remaining = Math.ceil(rateLimiter.getRemainingTime('login') / 1000);
      toast.error(`Too many attempts. Please try again in ${remaining} seconds.`);
      return;
    }

    if (!validateEmail(data.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    rateLimiter.recordAttempt('login');
    setIsLoading(true);

    try {
      await login(data);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Login failed. Please check your credentials.';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 bg-theme-bg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-theme-text mb-2">Welcome Back</h1>
          <p className="text-theme-muted font-medium">Sign in to your SmartDoctor account</p>
        </div>

        <div className="bg-white border border-theme-primary-light/50 rounded-3xl p-8 shadow-xl shadow-theme-primary-light/20">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" autoComplete="on">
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
                placeholder="Enter your password"
                {...register('password')}
                error={errors.password?.message}
                autoComplete="current-password"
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

            <Button type="submit" fullWidth loading={isLoading} className="mt-2 flex items-center justify-center gap-2">
              <LogIn size={16} /> Sign In
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm font-medium text-theme-muted">
              Don't have an account?{' '}
              <Link to="/signup" className="text-theme-primary hover:underline font-bold transition-colors">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
