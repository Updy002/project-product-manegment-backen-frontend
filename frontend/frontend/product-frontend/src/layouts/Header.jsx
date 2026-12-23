import { Bell, Search, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog';

const Header = ({ onMenuClick }) => {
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
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 sm:h-20 sm:px-8">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 md:hidden"
        >
          <Menu size={22} />
        </button>
        <div className="relative hidden w-full max-w-sm sm:block">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 pl-10 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="flex flex-shrink-0 items-center gap-2 sm:gap-6">
        <button className="relative text-slate-500 hover:text-blue-600" aria-label="Notifications">
          <Bell size={22} />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500"></span>
        </button>

        <div className="flex items-center gap-2 border-l border-slate-100 pl-3 sm:gap-3 sm:pl-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 font-bold text-white shadow-sm sm:h-10 sm:w-10">
            {firstLetter}
          </div>
          <div className="hidden text-left md:block">
            <p className="text-sm font-bold leading-tight text-slate-900">{username}</p>
            <p className="text-xs text-slate-500">{role}</p>
          </div>

          <button
            onClick={() => setConfirmOpen(true)}
            title="Logout"
            aria-label="Logout"
            className="ml-1 rounded-xl p-2 text-slate-400 transition-all hover:bg-red-50 hover:text-red-600 sm:ml-2"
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
