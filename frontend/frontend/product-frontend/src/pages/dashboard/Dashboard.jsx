import { useState, useEffect } from 'react';
import { Package, FolderTree, Truck, Users, DollarSign, ShoppingBag, Calendar, User, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import dashboardService from '../../services/dashboardService';

const StatCard = ({ title, count, icon: Icon, color, loading }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4"
  >
    <div className={`p-4 rounded-xl ${color} text-white`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm text-slate-500 font-medium">{title}</p>
      <h3 className="text-2xl font-black text-slate-900">
        {loading ? '...' : count}
      </h3>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    totalProducts: 0,
    totalSales: 0,
    totalRevenue: 0,
    lowStockProducts: 0,
    totalCategories: 0,
    totalSuppliers: 0,
    totalUsers: 0,
    recentSales: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await dashboardService.getDashboard();
      setDashboardData(response.data);
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500">Real-time metrics and operation stats.</p>
        </div>
        {!loading && !error && (
          <button 
            onClick={fetchDashboardData}
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
          >
            Refresh
          </button>
        )}
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-800">
          {error}
        </div>
      )}
      
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Products" 
          count={dashboardData.totalProducts} 
          icon={Package} 
          color="bg-blue-600"
          loading={loading}
        />
        <StatCard 
          title="Total Categories" 
          count={dashboardData.totalCategories || 0} 
          icon={FolderTree} 
          color="bg-indigo-600"
          loading={loading}
        />
        <StatCard 
          title="Total Suppliers" 
          count={dashboardData.totalSuppliers || 0} 
          icon={Truck} 
          color="bg-orange-500"
          loading={loading}
        />
        <StatCard 
          title="Total Users" 
          count={dashboardData.totalUsers || 0} 
          icon={Users} 
          color="bg-cyan-600"
          loading={loading}
        />
        <StatCard 
          title="Total Sales" 
          count={dashboardData.totalSales} 
          icon={ShoppingBag} 
          color="bg-purple-600"
          loading={loading}
        />
        <StatCard 
          title="Low Stock Alert" 
          count={dashboardData.lowStockProducts} 
          icon={Package} 
          color="bg-rose-500"
          loading={loading}
        />
        <StatCard 
          title="Total Revenue" 
          count={`$${dashboardData.totalRevenue.toFixed(2)}`} 
          icon={DollarSign} 
          color="bg-emerald-600"
          loading={loading}
        />
      </div>

      {/* Recent Sales Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-black text-slate-900">Recent Sales Activity</h2>
          <a href="/sales" className="text-sm text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1">
            View All Sales <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Product</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Cashier</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Qty</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Total Revenue</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-slate-400">Loading recent sales...</td>
                </tr>
              ) : !dashboardData.recentSales || dashboardData.recentSales.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-slate-400">No recent sales records.</td>
                </tr>
              ) : (
                dashboardData.recentSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-slate-800 flex items-center gap-3">
                      <ShoppingBag className="text-blue-500" size={16} />
                      {sale.productName}
                    </td>
                    <td className="p-4 text-sm text-slate-600 font-medium flex items-center gap-1.5">
                      <User size={12} className="text-slate-400" />
                      {sale.username}
                    </td>
                    <td className="p-4 text-sm font-semibold text-slate-700">{sale.quantity}</td>
                    <td className="p-4 font-bold text-emerald-600">${sale.totalPrice.toFixed(2)}</td>
                    <td className="p-4 text-sm text-slate-400 font-medium flex items-center gap-1.5">
                      <Calendar size={12} />
                      {new Date(sale.saleDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;