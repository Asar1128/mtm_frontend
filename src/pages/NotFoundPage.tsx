import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';

const NotFoundPage = () => (
  <div className="min-h-screen flex items-center justify-center px-4 bg-theme-bg">
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-theme-primary/10 rounded-full blur-3xl pointer-events-none" />

    <motion.div
      className="text-center relative z-10"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <p className="text-8xl font-extrabold text-theme-primary mb-4 drop-shadow-sm">404</p>
      <h1 className="text-3xl font-bold text-theme-text mb-3">Page not found</h1>
      <p className="text-theme-muted mb-10 max-w-sm mx-auto">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-3 justify-center flex-wrap">
        <Link to="/">
          <Button className="flex items-center gap-2"><Home size={16} /> Back to Home</Button>
        </Link>
        <button onClick={() => window.history.back()}>
          <Button variant="secondary" className="flex items-center gap-2"><ArrowLeft size={16} /> Go Back</Button>
        </button>
      </div>
    </motion.div>
  </div>
);

export default NotFoundPage;
