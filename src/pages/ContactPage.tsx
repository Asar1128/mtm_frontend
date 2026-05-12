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
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-theme-text">Get in <span className="text-theme-primary">Touch</span></h1>
            <p className="text-theme-muted max-w-xl mx-auto text-lg">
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
                  className="bg-white p-5 rounded-[24px] shadow-sm border border-theme-primary-light/30 flex items-start gap-5 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-2xl bg-theme-primary-light/50 flex items-center justify-center shrink-0">
                    <item.icon size={20} className="text-theme-primary" />
                  </div>
                  <div className="flex flex-col justify-center py-1">
                    <p className="text-[13px] font-bold text-theme-muted uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-base font-semibold text-theme-text">{item.value}</p>
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="flex-1 bg-theme-primary-light/50 rounded-[24px] p-6 border border-theme-primary-light"
              >
                <h3 className="font-bold text-theme-text mb-2 text-lg">Response time</h3>
                <p className="text-theme-muted leading-relaxed">We typically respond within <strong className="text-theme-text font-bold">24 hours</strong> on business days.</p>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              className="lg:col-span-3 bg-white rounded-[32px] p-8 md:p-10 shadow-sm border border-theme-primary-light/30"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-theme-text mb-8">Send a message</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Your name" placeholder="John Doe" error={errors.name?.message} {...register('name')} />
                  <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
                </div>
                <Input label="Subject" placeholder="What's this about?" error={errors.subject?.message} {...register('subject')} />
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-theme-text ml-1">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us more…"
                    className="w-full bg-white border border-slate-200 focus:border-theme-primary rounded-xl px-4 py-3 text-theme-text placeholder:text-slate-400 outline-none transition-all shadow-sm resize-none"
                    {...register('message')}
                  />
                  {errors.message && <p className="text-xs text-red-500 font-medium ml-1">{errors.message.message}</p>}
                </div>
                <Button type="submit" loading={isSubmitting} className="flex items-center gap-2 mt-4 shadow-lg shadow-theme-primary/20 w-full sm:w-auto px-8">
                  <Send size={18} /> Send Message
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
