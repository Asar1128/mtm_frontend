import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { AnimatePresence } from 'framer-motion';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from '@/context/AuthContext';
import { PrivateRoute, RoleRoute } from '@/routes/PrivateRoute';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import SearchPage from '@/pages/SearchPage';
import DoctorProfilePage from '@/pages/DoctorProfilePage';
import AppointmentsPage from '@/pages/AppointmentsPage';
import ChatPage from '@/pages/ChatPage';
import DoctorDashboardPage from '@/pages/DoctorDashboardPage';
import DoctorProfileEditPage from '@/pages/DoctorProfileEditPage';
import DoctorAvailabilityPage from '@/pages/DoctorAvailabilityPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import NotFoundPage from '@/pages/NotFoundPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-theme-bg text-theme-text font-sans">
            <Navbar />
            <AnimatePresence mode="wait">
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/doctors/:id" element={<DoctorProfilePage />} />

                {/* Protected routes - any authenticated user */}
                <Route element={<PrivateRoute />}>
                  <Route path="/appointments" element={<AppointmentsPage />} />
                  <Route path="/chat" element={<ChatPage />} />
                </Route>

                {/* Doctor-only routes */}
                <Route element={<RoleRoute allowedRoles={['DOCTOR']} />}>
                  <Route path="/doctor/dashboard" element={<DoctorDashboardPage />} />
                  <Route path="/doctor/profile" element={<DoctorProfileEditPage />} />
                  <Route path="/doctor/availability" element={<DoctorAvailabilityPage />} />
                </Route>

                {/* Patient-only routes */}
                <Route element={<RoleRoute allowedRoles={['PATIENT']} />}>
                  <Route path="/dashboard" element={<SearchPage />} />
                </Route>

                {/* 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AnimatePresence>
            <Footer />
          </div>

          <ToastContainer
            position="top-right"
            autoClose={4000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            theme="dark"
            toastStyle={{
              background: '#1e293b',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#f1f5f9',
            }}
          />
        </BrowserRouter>
      </AuthProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
