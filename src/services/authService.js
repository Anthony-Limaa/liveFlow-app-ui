import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL + '/auth/';

// Registrar un usuario
const register = (userData) => {
  return axios.post(API_URL + 'register', userData);
};

// Iniciar sesión
const login = (userData) => {
  return axios.post(API_URL + 'login', userData);
};

const authService = {
  register,
  login,
};

export default authService;