'use client';

import { useAppSelector } from '@/store/hooks';
import { 
  Home, 
  Users, 
  Building, 
  User, 
  AlertTriangle, 
  Play
} from 'lucide-react';
import Image from 'next/image';

interface SidebarProps {
  activePage: string;
}

export default function Sidebar({ activePage }: SidebarProps) {
  const { user } = useAppSelector((state) => state.auth);

  const navigationItems = [
    { name: 'Dashboard', icon: Home, href: '/dashboard', active: activePage === 'dashboard' },
    { name: 'Customers', icon: Users, href: '/customers', active: activePage === 'customers' },
    { name: 'Properties', icon: Building, href: '/properties', active: activePage === 'properties' },
    { name: 'Users', icon: User, href: '/users', active: activePage === 'users' },
    { name: 'Incidents', icon: AlertTriangle, href: '/incidents', active: activePage === 'incidents' },
    { name: 'Playbacks', icon: Play, href: '/playbacks', active: activePage === 'playbacks' },
  ];

  return (
    <div className="w-64 bg-white shadow-lg h-screen fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="text-center">
          <Image
            src="/logo-avm.svg"
            alt="American Virtual Monitoring Logo"
            width={200}
            height={60}
            className="mx-auto"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-6">
        <div className="px-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                  item.active
                    ? 'bg-blue-50 text-blue-900 border-r-2 border-blue-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
