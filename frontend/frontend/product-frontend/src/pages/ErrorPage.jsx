import { Home, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-600">500 Error</p>
        <h1 className="mt-4 text-4xl font-black text-slate-900">Something went wrong</h1>
        <p className="mt-4 text-base text-slate-600">
          An unexpected issue occurred while loading this page. Please try again or return to the dashboard.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Home size={18} /> Return to Dashboard
          </button>
          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <RefreshCw size={18} /> Reload Page
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ErrorPage;
