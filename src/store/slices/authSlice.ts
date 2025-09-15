import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  username: string;
  fullname: string;
  role: string;
  permissions: {
    recordType: string;
    actions: {
      type: string;
      sites: string[] | null;
      customers: string[] | null;
      stages: string[];
      allSites: boolean;
      allCustomers: boolean;
    }[];
  }[];
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<{ 
      username: string;
      fullname: string;
      role: string;
      accessToken: string;
      refreshToken: string;
      permissions: any[];
    }>) => {
      state.isLoading = false;
      state.isAuthenticated = true;
      state.user = {
        username: action.payload.username,
        fullname: action.payload.fullname,
        role: action.payload.role,
        permissions: action.payload.permissions,
      };
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.error = null;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
