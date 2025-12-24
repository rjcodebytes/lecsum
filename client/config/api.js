export const API_BASE_URL = import.meta.env.VITE_API_URL ;

export const API_ENDPOINTS = {
  SIGNUP: '/auth/register',
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',

   // Admin
  ADMIN_LOGIN: "/admin/login",
  ADMIN_LOGOUT: "/admin/logout",
  
};


// Helper function to build full URL
export const buildApiUrl = (endpoint) => {
  return `${API_BASE_URL}${endpoint}`;
};