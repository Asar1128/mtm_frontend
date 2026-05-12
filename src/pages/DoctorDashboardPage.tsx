import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Calendar,
  MessageSquare,

  Users,
  TrendingUp,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { appointmentApi } from '@/api/appointment.api';
import { chatApi } from '@/api/chat.api';
import { useAuth } from '@/context/AuthContext';

export default function DoctorDashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const { data: appointments, isLoading: appointmentsLoading } = useQuery({
    queryKey: ['doctor-appointments'],
    queryFn: () => appointmentApi.getMyAppointments().then((res) => res.data.data!),
  });

  const { data: sessions, isLoading: sessionsLoading } = useQuery({
    queryKey: ['doctor-sessions'],
    queryFn: () => chatApi.getSessions().then((res) => res.data.data!),
  });

  if (appointmentsLoading || sessionsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const upcomingAppointments = appointments?.filter((a) =>
    ['PENDING', 'CONFIRMED'].includes(a.status)
  ) || [];

  const stats = [
    {
      label: 'Upcoming Appointments',
      value: upcomingAppointments.length,
      icon: Calendar,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
    },
    {
      label: 'Total Patients',
      value: new Set(appointments?.map((a) => a.patientId)).size || 0,
      icon: Users,
      color: 'text-sky-400',
      bg: 'bg-sky-500/10',
    },
    {
      label: 'Unread Messages',
      value: sessions?.filter((s) => s.status === 'ACTIVE').length || 0,
      icon: MessageSquare,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
    {
      label: 'Completion Rate',
      value: appointments?.length
        ? Math.round(
            (appointments.filter((a) => a.status === 'COMPLETED').length / appointments.length) * 100
          )
        : 0,
      icon: TrendingUp,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
      suffix: '%',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Doctor Dashboard</h1>
          <p className="text-slate-400">Welcome back, {user?.email?.split('@')[0]}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5"
            >
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                <stat.icon className={stat.color} size={20} />
              </div>
              <p className="text-2xl font-bold text-white">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upcoming Appointments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Calendar size={18} className="text-emerald-400" />
                Upcoming Appointments
              </h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => navigate('/appointments')}
              >
                View All <ArrowRight size={14} />
              </Button>
            </div>
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-3">
                {upcomingAppointments.slice(0, 5).map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl"
                  >
                    <Avatar fallback={apt.patient?.name || 'P'} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-sm truncate">
                        {apt.patient?.name || 'Unknown Patient'}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Clock size={12} /> {apt.appointmentDate} {apt.startTime}
                        </span>
                        <Badge variant={apt.consultationType === 'ONLINE' ? 'info' : 'outline'} size="sm">
                          {apt.consultationType}
                        </Badge>
                      </div>
                    </div>
                    <Badge
                      variant={apt.status === 'CONFIRMED' ? 'success' : 'warning'}
                      size="sm"
                    >
                      {apt.status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="mx-auto text-slate-600 mb-2" size={32} />
                <p className="text-slate-500 text-sm">No upcoming appointments</p>
              </div>
            )}
          </motion.div>

          {/* Recent Chats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <MessageSquare size={18} className="text-amber-400" />
                Recent Conversations
              </h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => navigate('/chat')}
              >
                View All <ArrowRight size={14} />
              </Button>
            </div>
            {sessions && sessions.length > 0 ? (
              <div className="space-y-3">
                {sessions.slice(0, 5).map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl cursor-pointer hover:bg-slate-800 transition-colors"
                    onClick={() => navigate('/chat')}
                  >
                    <Avatar fallback={session.patient?.name || 'P'} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-sm truncate">
                        {session.patient?.name || 'Unknown Patient'}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {session.status === 'AI_HANDLING'
                          ? 'AI is handling this conversation'
                          : 'Tap to view messages'}
                      </p>
                    </div>
                    {session.status === 'AI_HANDLING' && (
                      <Badge variant="warning" size="sm">AI</Badge>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <MessageSquare className="mx-auto text-slate-600 mb-2" size={32} />
                <p className="text-slate-500 text-sm">No conversations yet</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 bg-slate-900/50 border border-slate-800 rounded-2xl p-6"
        >
          <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => navigate('/doctor/profile')}>
              <Users size={16} className="mr-2" /> Edit Profile
            </Button>
            <Button variant="secondary" onClick={() => navigate('/doctor/availability')}>
              <Calendar size={16} className="mr-2" /> Manage Availability
            </Button>
            <Button variant="secondary" onClick={() => navigate('/chat')}>
              <MessageSquare size={16} className="mr-2" /> Messages
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
