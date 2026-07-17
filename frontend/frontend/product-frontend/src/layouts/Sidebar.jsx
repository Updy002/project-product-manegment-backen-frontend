import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, FolderTree, Truck, ShoppingBag, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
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
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6 flex-shrink-0">
      <h2 className="text-2xl font-black mb-10">
        PMS<span className="text-blue-500">.</span>
      </h2>

      <nav className="space-y-4">
        {menuItems
          .filter(item => item.roles.includes(user?.role))
          .map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({isActive}) =>
                `flex items-center gap-4 p-3 rounded-xl transition-all font-medium ${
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
  );
};

export default Sidebar;