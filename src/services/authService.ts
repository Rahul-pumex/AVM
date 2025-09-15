import api from './api';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface Permission {
  recordType: string;
  actions: {
    type: string;
    sites: string[] | null;
    customers: string[] | null;
    stages: string[];
    allSites: boolean;
    allCustomers: boolean;
  }[];
}

export interface LoginResponse {
  username: string;
  fullname: string;
  role: string;
  accessToken: string;
  refreshToken: string;
  permissions: Permission[];
}

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  getCurrentUser: async (): Promise<LoginResponse> => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  refreshToken: async (): Promise<{ accessToken: string }> => {
    const response = await api.post('/auth/refresh');
    return response.data;
  },
};
