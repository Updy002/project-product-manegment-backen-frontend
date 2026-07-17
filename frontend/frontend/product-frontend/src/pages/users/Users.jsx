import { useState, useEffect } from 'react';
import { User, Shield, ShieldAlert, X } from 'lucide-react';
import userService from '../../services/userService';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await userService.getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
      setNotification({ type: 'error', message: 'Failed to load users list.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-8 max-w-5xl mx-auto bg-slate-50 min-h-screen">
      {notification && (
        <div className="mb-6 p-4 rounded-xl flex justify-between items-center bg-red-50 border border-red-200 text-red-800">
          <span className="font-semibold text-sm">{notification.message}</span>
          <button onClick={() => setNotification(null)} className="hover:opacity-75">
            <X size={18} />
          </button>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900">User Directory</h1>
        <p className="text-slate-500">View and audit all registered cashiers and system administrators.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-100">
              <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Username</th>
              <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Access Level / Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              <tr>
                <td colSpan="2" className="p-10 text-center text-slate-500">Loading user records...</td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan="2" className="p-10 text-center text-slate-500">No users found in system.</td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="p-5 font-bold text-slate-850 flex items-center gap-3">
                    <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center text-slate-650">
                      <User size={16} />
                    </div>
                    {u.username}
                  </td>
                  <td className="p-5">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      u.role === 'ADMIN' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {u.role === 'ADMIN' ? <ShieldAlert size={12} /> : <Shield size={12} />}
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
