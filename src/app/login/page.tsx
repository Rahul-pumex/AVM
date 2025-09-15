'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginStart, loginSuccess, loginFailure } from '@/store/slices/authSlice';
import { authService } from '@/services/authService';
import LoginForm from '@/components/auth/LoginForm';
import SurveillanceGrid from '@/components/auth/SurveillanceGrid';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLoading, error } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleLogin = async (username: string, password: string) => {
    try {
      dispatch(loginStart());
      const response = await authService.login({ username, password });
      dispatch(loginSuccess(response));
      
      // Store tokens and user data in localStorage
      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);
      localStorage.setItem('userData', JSON.stringify({
        username: response.username,
        fullname: response.fullname,
        role: response.role,
        permissions: response.permissions
      }));
      
      // Redirect to dashboard
      router.push('/dashboard');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';
      dispatch(loginFailure(errorMessage));
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex items-center justify-center bg-white px-6">
        <LoginForm
          onSubmit={handleLogin}
          isLoading={isLoading}
          error={error}
        />
      </div>

      {/* Right Side - Surveillance Grid */}
      <div className="hidden lg:block lg:w-2/5">
        <SurveillanceGrid />
      </div>
    </div>
  );
}
