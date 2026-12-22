import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const Login = ({ initialMode = 'login' }) => {
  const [isRegister, setIsRegister] = useState(initialMode === 'register');
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        username: formData.username.trim(),
        password: formData.password,
      };

      const authData = isRegister
        ? await register(payload)
        : await login(payload);

      if (authData?.token) {
        const redirectPath = authData.role === 'ADMIN' ? '/dashboard' : '/user/dashboard';
        toast.success(isRegister ? 'Account created! Welcome!' : 'Welcome back!');
        navigate(redirectPath);
      } else {
        setError('Please check your username and password and try again.');
      }
    } catch (err) {
      const serverMessage = err.response?.data?.message;
      const fallback = isRegister
        ? 'Registration failed. Please try another username.'
        : 'Login failed. Please check your credentials.';
      setError(serverMessage || fallback);
      toast.error(serverMessage || fallback);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegister((prev) => !prev);
    setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 bg-slate-900 rounded-3xl border border-slate-800"
      >
        <h2 className="text-3xl font-black text-white mb-2">
          {isRegister ? 'Create Account' : 'Soo Gal'}
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          {isRegister
            ? 'Register as a user to browse products and record sales.'
            : 'Sign in with your username and password.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-sm text-red-400">{error}</p>}
          <input
            type="text"
            placeholder="Username"
            required
            minLength={isRegister ? 3 : 1}
            className="w-full p-4 rounded-xl bg-slate-800 text-white border border-slate-700 focus:border-blue-500 outline-none"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            required
            minLength={isRegister ? 6 : 1}
            className="w-full p-4 rounded-xl bg-slate-800 text-white border border-slate-700 focus:border-blue-500 outline-none"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 py-4 rounded-xl font-bold text-white hover:bg-purple-600 transition-all disabled:opacity-50"
          >
            {loading ? 'Loading...' : isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <button
          type="button"
          onClick={toggleMode}
          className="w-full mt-5 text-sm text-slate-400 hover:text-white transition-colors"
        >
          {isRegister
            ? 'Already have an account? Login'
            : "Don't have an account? Register"}
        </button>
      </motion.div>
    </div>
  );
};

export default Login;
