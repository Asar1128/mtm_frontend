import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { contactApi } from '@/api/contact.api';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import type { ContactRequest } from '@/types';

const schema = z.object({
  name:    z.string().min(2, 'Name is required'),
  email:   z.string().email('Enter a valid email'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

const info = [
  { icon: Mail,    label: 'Email',    value: 'hello@mtm.dev'     },
  { icon: Phone,   label: 'Phone',    value: '+1 (555) 000-0000' },
  { icon: MapPin,  label: 'Location', value: 'Remote, Worldwide'  },
];

const ContactPage = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactRequest>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: ContactRequest) => {
    try {
      await contactApi.send(data);
      toast.success('Message sent! We\'ll get back to you soon.');
      reset();
    } catch {
      toast.error('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Get in <span className="gradient-text">Touch</span></h1>
            <p className="text-slate-400 max-w-xl mx-auto">
              Have a question, a project idea, or just want to say hi? We'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Info cards */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {info.map((item, i) => (
                <motion.div
                  key={item.label}
                  custom={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="card flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-600/20 flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-brand-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{item.label}</p>
                    <p className="text-sm font-medium text-white">{item.value}</p>
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="card flex-1 bg-gradient-to-br from-brand-600/20 to-violet-600/20 border-brand-500/20"
              >
                <h3 className="font-semibold text-white mb-2">Response time</h3>
                <p className="text-sm text-slate-400">We typically respond within <strong className="text-white">24 hours</strong> on business days.</p>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              className="lg:col-span-3 card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-lg font-semibold text-white mb-6">Send a message</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Your name" placeholder="John Doe" error={errors.name?.message} {...register('name')} />
                  <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
                </div>
                <Input label="Subject" placeholder="What's this about?" error={errors.subject?.message} {...register('subject')} />
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-300">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us more…"
                    className="input-field resize-none"
                    {...register('message')}
                  />
                  {errors.message && <p className="text-xs text-red-400">{errors.message.message}</p>}
                </div>
                <Button type="submit" loading={isSubmitting} className="flex items-center gap-2 mt-2">
                  <Send size={15} /> Send Message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
