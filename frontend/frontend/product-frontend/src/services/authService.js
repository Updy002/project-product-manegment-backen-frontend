import api from './axios';
import { tokenService } from './tokenService';

const saveAuth = (authData) => {
  if (authData?.token) {
    tokenService.setToken(authData.token);
    tokenService.setUser({
      username: authData.username,
      role: authData.role,
    });
  }
  return authData;
};

const authService = {
  login: async ({ username, password }) => {
    const response = await api.post('/auth/login', { username, password });
    return saveAuth(response.data);
  },

  register: async ({ username, password }) => {
    const response = await api.post('/auth/register', { username, password });
    return saveAuth(response.data);
  },

  logout: () => {
    tokenService.clearAuth();
  },
};

export default authService;
