import { Bell, Search, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const username = user?.username || 'Guest';
  const role = user?.role || 'USER';
  const firstLetter = username.charAt(0).toUpperCase();

  return (
    <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10">
      {/* Search Bar-ka yar ee Header-ka */}
      <div className="relative w-96">
        <Search className="absolute left-3 top-3 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search anything..." 
          className="w-full pl-10 p-2.5 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:border-blue-500 text-sm"
        />
      </div>

      {/* Notifications iyo Profile */}
      <div className="flex items-center gap-6">
        <button className="relative text-slate-500 hover:text-blue-600">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l pl-6 border-slate-100">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-sm">
            {firstLetter}
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-sm font-bold text-slate-900 leading-tight">{username}</p>
            <p className="text-xs text-slate-500">{role}</p>
          </div>
          
          <button 
            onClick={() => setConfirmOpen(true)}
            title="Logout"
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all ml-2"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Are you sure?"
        message="Are you sure you want to logout?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          handleLogout();
        }}
      />
    </header>
  );
};

export default Header;