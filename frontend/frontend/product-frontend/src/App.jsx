import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';
import MainLayout from './layouts/MainLayout';

// Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Dashboard from './pages/dashboard/Dashboard';
import UserDashboard from './pages/user/UserDashboard';
import ProductList from './pages/products/ProductList';
import Categories from './pages/categories/Categories';
import Suppliers from './pages/suppliers/Suppliers';
import Sales from './pages/sales/Sales';
import Users from './pages/users/Users';
import NotFound from './pages/NotFound';
import ErrorPage from './pages/ErrorPage';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex h-screen items-center justify-center text-white">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to={user?.role === 'ADMIN' ? '/dashboard' : '/user/dashboard'} replace />;
  }

  return children;
};

function App() {
  return (
      <Routes>
        {/* 1. Public Routes (No Sidebar) */}
        <Route path="/" element={
          <MainLayout>
            <Home />
          </MainLayout>
        } />
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login initialMode="register" />} />

        {/* 2. Private/Admin/User Routes (With Sidebar) */}
        
        {/* Admin Dashboard Route */}
        <Route path="/dashboard" element={
          <ProtectedRoute roles={[ 'ADMIN' ]}>
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* User Dashboard Route */}
        <Route path="/user/dashboard" element={
          <ProtectedRoute roles={[ 'USER' ]}>
            <DashboardLayout>
              <UserDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Products Route */}
        <Route path="/products" element={
        <ProtectedRoute roles={[ 'ADMIN','USER' ]}>
            <DashboardLayout>
              <ProductList />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Categories Route */}
        <Route path="/categories" element={
          <ProtectedRoute roles={[ 'ADMIN' ]}>
            <DashboardLayout>
              <Categories/>
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Suppliers Route */}
        <Route path="/suppliers" element={
          <ProtectedRoute roles={[ 'ADMIN' ]}>
            <DashboardLayout>
              <Suppliers/>
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Sales Route */}
        <Route path="/sales" element={
          <ProtectedRoute roles={[ 'ADMIN', 'USER' ]}>
            <DashboardLayout>
              <Sales />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Users Route */}
        <Route path="/users" element={
          <ProtectedRoute roles={[ 'ADMIN' ]}>
            <DashboardLayout>
              <Users />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFound />} />
        <Route path="/error" element={<ErrorPage />} />
      </Routes>
  );
}

export default App;