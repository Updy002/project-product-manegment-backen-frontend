import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, FolderTree, Truck, ShoppingBag, Users, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  const menuItems = [
    {
      name: "Dashboard",
      path: user?.role === 'ADMIN' ? "/dashboard" : "/user/dashboard",
      icon: <LayoutDashboard />,
      roles: ["ADMIN", "USER"]
    },
    {
      name: "Products",
      path: "/products",
      icon: <Package />,
      roles: ["ADMIN", "USER"]
    },
    {
      name: "Categories",
      path: "/categories",
      icon: <FolderTree />,
      roles: ["ADMIN"]
    },
    {
      name: "Suppliers",
      path: "/suppliers",
      icon: <Truck />,
      roles: ["ADMIN"]
    },
    {
      name: "Sales",
      path: "/sales",
      icon: <ShoppingBag />,
      roles: ["ADMIN", "USER"]
    },
    {
      name: "Users",
      path: "/users",
      icon: <Users />,
      roles: ["ADMIN"]
    }
  ];

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/50 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-shrink-0 flex-col bg-slate-900 p-5 text-white transition-transform duration-200 md:static md:min-h-screen md:translate-x-0 md:p-6 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Main navigation"
      >
        <div className="mb-8 flex items-center justify-between md:mb-10">
          <h2 className="text-2xl font-black">
            PMS<span className="text-blue-500">.</span>
          </h2>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-2">
          {menuItems
            .filter(item => item.roles.includes(user?.role))
            .map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-4 rounded-xl p-3 font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
