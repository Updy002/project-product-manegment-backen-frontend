import api from './axios';

const userService = {
  getUsers: () => api.get('/users'),
};

export default userService;
