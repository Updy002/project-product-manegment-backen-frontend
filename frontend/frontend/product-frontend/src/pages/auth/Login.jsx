import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const authData = await login({
        username: formData.username,
        password: formData.password,
      });

      if (authData?.token) {
        const redirectPath = authData.role === 'ADMIN' ? '/dashboard' : '/user/dashboard';
        toast.success('Welcome back!');
        navigate(redirectPath);
      } else {
        setError('Please check your username and password and try again.');
      }
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      toast.error('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 bg-slate-900 rounded-3xl border border-slate-800"
      >
        <h2 className="text-3xl font-black text-white mb-6">Soo Gal</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          {error && <p className="text-sm text-red-400">{error}</p>}
          <input 
            type="text" placeholder="Username" required
            className="w-full p-4 rounded-xl bg-slate-800 text-white border border-slate-700 focus:border-blue-500 outline-none"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          />
          <input 
            type="password" placeholder="Password" required
            className="w-full p-4 rounded-xl bg-slate-800 text-white border border-slate-700 focus:border-blue-500 outline-none"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 py-4 rounded-xl font-bold text-white hover:bg-purple-600 transition-all disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Login'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;