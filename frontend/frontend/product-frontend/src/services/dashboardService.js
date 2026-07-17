import api from './axios';

const dashboardService = {
  getDashboard: () => api.get('/dashboard')
};

export default dashboardService;
