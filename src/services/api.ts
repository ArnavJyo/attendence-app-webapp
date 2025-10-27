import axios, { AxiosResponse } from 'axios';
import { 
  User, 
  AttendanceRecord, 
  AttendanceStats, 
  LoginRequest, 
  RegisterRequest, 
  AuthResponse, 
  AttendanceFilters 
} from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response: AxiosResponse<AuthResponse> = await api.post('/api/auth/login', credentials);
    return response.data;
  },

  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    const response: AxiosResponse<AuthResponse> = await api.post('/api/auth/register', userData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('access_token');
  },

  isManager: (): boolean => {
    const user = authService.getCurrentUser();
    return user?.is_manager || false;
  }
};

export const attendanceService = {
  getRecords: async (filters: AttendanceFilters = {}): Promise<{
    records: AttendanceRecord[];
    pagination: {
      page: number;
      per_page: number;
      total: number;
      pages: number;
      has_next: boolean;
      has_prev: boolean;
    };
  }> => {
    const response = await api.get('/api/attendance/records', { params: filters });
    return response.data;
  },

  getStats: async (startDate?: string, endDate?: string): Promise<AttendanceStats> => {
    const params: any = {};
    if (startDate) params.start_date = startDate;
    if (endDate) params.end_date = endDate;
    
    const response = await api.get('/api/attendance/stats', { params });
    return response.data;
  }
};

export const userService = {
  getUsers: async (): Promise<User[]> => {
    const response = await api.get('/api/users');
    return response.data.users;
  }
};

export default api;
