import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import { tokenService } from '../services/tokenService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = tokenService.getUser();
    if (storedUser) {
      setUser(storedUser);
    }

    const token = tokenService.getToken();
    if (!storedUser && token) {
      const decoded = tokenService.parseJwt(token);
      if (decoded) {
        setUser({
          username: decoded.sub || decoded.username || '',
          role: decoded.role || decoded.authorities || 'USER',
        });
      }
    }

    setLoading(false);
  }, []);

  const login = async ({ username, password }) => {
    const authData = await authService.login({ username, password });
    if (authData?.token) {
      setUser({ username: authData.username, role: authData.role });
    }
    return authData;
  };

  const register = async ({ username, password }) => {
    const authData = await authService.register({ username, password });
    if (authData?.token) {
      setUser({ username: authData.username, role: authData.role });
    }
    return authData;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);