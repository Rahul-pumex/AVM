'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginSuccess } from '@/store/slices/authSlice';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import DashboardStats from '@/components/dashboard/DashboardStats';
import IncidentsChart from '@/components/dashboard/IncidentsChart';

export default function DashboardPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Check if user has tokens in localStorage
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');
    const userData = localStorage.getItem('userData');
    
    if (!accessToken || !refreshToken || !userData) {
      router.push('/login');
      return;
    }

    // If we have tokens but Redux state is not authenticated, 
    // restore the user session from localStorage
    if (!isAuthenticated) {
      try {
        const parsedUserData = JSON.parse(userData);
        
        dispatch(loginSuccess({
          username: parsedUserData.username,
          fullname: parsedUserData.fullname,
          role: parsedUserData.role,
          accessToken: accessToken,
          refreshToken: refreshToken,
          permissions: parsedUserData.permissions
        }));
      } catch (error) {
        // If userData is corrupted, redirect to login
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userData');
        router.push('/login');
      }
    }
  }, [isAuthenticated, router, dispatch]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activePage="dashboard" />
      
      <div className="ml-64">
        <Header 
          title="ADMIN DASHBOARD" 
          subtitle="Development in progress....Hardcoded data"
        />
        
        <div className="p-6">
          <DashboardStats />
          <IncidentsChart />
        </div>
      </div>
    </div>
  );
}
