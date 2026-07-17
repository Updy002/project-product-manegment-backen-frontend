import api from './axios';
import { tokenService } from './tokenService';

const authService = {
  login: async ({ username, password }) => {
    const response = await api.post('/auth/login', { username, password });
    const authData = response.data;

    if (authData?.token) {
      tokenService.setToken(authData.token);
      tokenService.setUser({
        username: authData.username,
        role: authData.role
      });
    }

    return authData;
  },

  logout: () => {
    tokenService.clearAuth();
  }
};

export default authService;
