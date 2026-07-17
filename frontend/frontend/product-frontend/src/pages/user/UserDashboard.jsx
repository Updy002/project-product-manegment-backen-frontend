import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Package, ShoppingBag, DollarSign, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import productService from '../../services/productService';
import salesService from '../../services/salesService';

const UserDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    productsAvailable: 0,
    userSalesCount: 0,
    userRevenue: 0,
    recentSales: []
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [prodResponse, salesResponse] = await Promise.all([
          productService.getAllProducts(),
          salesService.getSales()
        ]);
        
        const products = prodResponse.data || [];
        const userSales = salesResponse.data || [];
        
        const productsAvailable = products.filter(p => p.quantity > 0).length;
        const userSalesCount = userSales.length;
        const userRevenue = userSales.reduce((sum, s) => sum + s.totalPrice, 0);
        
        // Get up to 5 recent sales
        const recentSales = [...userSales]
          .sort((a, b) => new Date(b.saleDate) - new Date(a.saleDate))
          .slice(0, 5);

        setStats({
          productsAvailable,
          userSalesCount,
          userRevenue,
          recentSales
        });
      } catch (error) {
        console.error("Error loading user dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statCards = [
    {
      title: 'Products in Stock',
      value: loading ? '...' : stats.productsAvailable.toString(),
      icon: Package,
      bg: 'bg-blue-600',
    },
    {
      title: 'Your Sales Count',
      value: loading ? '...' : stats.userSalesCount.toString(),
      icon: ShoppingBag,
      bg: 'bg-purple-600',
    },
    {
      title: 'Your Sales Revenue',
      value: loading ? '...' : `$${stats.userRevenue.toFixed(2)}`,
      icon: DollarSign,
      bg: 'bg-emerald-600',
    },
  ];

  return (
    <div className="p-8 space-y-10">
      <header>
        <h1 className="text-4xl font-black text-slate-900">User Dashboard</h1>
        <p className="text-slate-600 mt-3 max-w-2xl">
          Welcome back, <span className="font-bold text-slate-800">{user?.username || 'User'}</span>. This is your personal cashier workspace.
        </p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">{card.title}</p>
                <div className={`inline-flex items-center justify-center rounded-2xl p-3 text-white ${card.bg}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <h2 className="mt-4 text-3xl font-black text-slate-900">{card.value}</h2>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-1"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="rounded-2xl bg-slate-950 p-4 text-white">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Cashier Profile</h3>
              <p className="text-slate-500 text-sm">Role: {user?.role || 'USER'}</p>
            </div>
          </div>

          <div className="space-y-4 text-slate-600">
            <div className="border-b pb-2">
              <p className="text-xs text-slate-400 font-bold uppercase">Username</p>
              <p className="font-semibold text-slate-900">{user?.username || 'N/A'}</p>
            </div>
            <div className="border-b pb-2">
              <p className="text-xs text-slate-400 font-bold uppercase">Access Level</p>
              <p className="font-semibold text-slate-900">Standard Cashier (USER)</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase">Permissions</p>
              <ul className="text-sm list-disc pl-4 space-y-1 mt-1">
                <li>Browse product catalog</li>
                <li>Record customer sales</li>
                <li>Track personal sales history</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Recent Sales History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-2"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-black text-slate-900">Your Recent Sales</h3>
            <a href="/sales" className="text-sm text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1">
              Go to Sales <ArrowRight size={16} />
            </a>
          </div>

          <div className="overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Product</th>
                  <th className="p-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Qty</th>
                  <th className="p-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Revenue</th>
                  <th className="p-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="p-4 text-center text-slate-400">Loading sales data...</td>
                  </tr>
                ) : stats.recentSales.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-4 text-center text-slate-400">You haven't recorded any sales yet.</td>
                  </tr>
                ) : (
                  stats.recentSales.map((sale) => (
                    <tr key={sale.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3 font-bold text-slate-800 flex items-center gap-2">
                        <ShoppingBag size={14} className="text-blue-500" />
                        {sale.productName}
                      </td>
                      <td className="p-3 text-sm font-semibold text-slate-700">{sale.quantity}</td>
                      <td className="p-3 font-bold text-emerald-600">${sale.totalPrice.toFixed(2)}</td>
                      <td className="p-3 text-xs text-slate-450 flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(sale.saleDate).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default UserDashboard;
