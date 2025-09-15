'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginSuccess } from '@/store/slices/authSlice';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import { Search, Filter, Plus, MoreVertical, Edit, Ban, Trash2 } from 'lucide-react';
import { EntityConfig } from '@/config/entityConfig';
import AddNewForm from './AddNewForm';

interface EntityListPageProps {
  entityConfig: EntityConfig;
  activePage: string;
}

export default function EntityListPage({ entityConfig, activePage }: EntityListPageProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'inactive'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter items based on active tab and search term
  const filteredItems = entityConfig.mockData.filter(item => {
    const matchesTab = activeTab === 'all' || item.status === activeTab;
    const matchesSearch = Object.values(item).some(value => 
      typeof value === 'string' && value.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return matchesTab && matchesSearch;
  });

  const handleAddNew = () => {
    setShowAddForm(true);
  };

  const handleBackToList = () => {
    setShowAddForm(false);
    setFormData({});
  };

  const handleEdit = (itemId: number) => {
    setActiveDropdown(null);
    const editRoute = `${entityConfig.route}/edit/${itemId}`;
    
    try {
      router.push(editRoute);
    } catch (error) {
      console.error('Navigation error:', error);
      alert(`Navigation failed: ${error}`);
    }
  };

  const handleBlock = (itemId: number) => {
    setActiveDropdown(null);
    console.log('Block item:', itemId);
  };

  const handleDelete = (itemId: number) => {
    setActiveDropdown(null);
    console.log('Delete item:', itemId);
  };

  const handleSubmit = (formData: Record<string, any>) => {
    console.log('Form data:', formData);
    handleBackToList();
  };

  // Improved click outside handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setActiveDropdown(null);
      }
    }

    if (activeDropdown !== null) {
      const timer = setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside);
      }, 100);
      
      return () => {
        clearTimeout(timer);
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [activeDropdown]);

  // Authentication check
  useEffect(() => {
    if (!isAuthenticated) {
      const accessToken = localStorage.getItem('accessToken');
      const refreshToken = localStorage.getItem('refreshToken');
      const userData = localStorage.getItem('userData');
      
      if (!accessToken || !refreshToken || !userData) {
        router.push('/login');
        return;
      }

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
      <Sidebar activePage={activePage} />
      
      <div className="ml-64">
        <Header 
          title={entityConfig.displayName} 
        />
        
        <div className="p-6">
          <div className="w-full">
            {/* Tabs */}
            <div className="flex space-x-6 mb-6">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 font-medium rounded-md transition-colors ${
                  activeTab === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab('active')}
                className={`px-4 py-2 font-medium rounded-md transition-colors ${
                  activeTab === 'active'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setActiveTab('inactive')}
                className={`px-4 py-2 font-medium rounded-md transition-colors ${
                  activeTab === 'inactive'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Inactive
              </button>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Q Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={handleAddNew}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add New</span>
              </button>
            </div>

            {/* Items Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      {entityConfig.tableColumns.map((column) => (
                        <th key={column.key} className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${column.width || ''}`}>
                          {column.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredItems.map((item, index) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        {entityConfig.tableColumns.map((column) => {
                          if (column.key === 'slNo') {
                            return (
                              <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {index + 1}
                              </td>
                            );
                          }
                          
                          if (column.key === 'actions') {
                            return (
                              <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 relative">
                                <div className="relative">
                                  <button 
                                    onClick={(e) => {
                                      console.log('Dropdown button clicked for item:', item.id);
                                      e.preventDefault();
                                      e.stopPropagation();
                                      setActiveDropdown(activeDropdown === item.id ? null : item.id);
                                    }}
                                    className="text-gray-400 hover:text-gray-600 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                    type="button"
                                  >
                                    <MoreVertical className="w-4 h-4" />
                                  </button>
                                  
                                  {activeDropdown === item.id && (
                                    <div 
                                      ref={dropdownRef}
                                      className="absolute right-0 top-full mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-[9999]"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                      }}
                                    >
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          handleEdit(item.id);
                                        }}
                                        className="w-full flex items-center px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 transition-colors text-left cursor-pointer"
                                      >
                                        <Edit className="w-4 h-4 mr-3" />
                                        View / Edit
                                      </button>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          handleBlock(item.id);
                                        }}
                                        className="w-full flex items-center px-4 py-2 text-sm text-yellow-600 hover:bg-yellow-50 transition-colors text-left cursor-pointer"
                                      >
                                        <Ban className="w-4 h-4 mr-3" />
                                        Block
                                      </button>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          console.log('Delete button clicked!', item.id);
                                          e.preventDefault();
                                          e.stopPropagation();
                                          handleDelete(item.id);
                                        }}
                                        className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left cursor-pointer"
                                      >
                                        <Trash2 className="w-4 h-4 mr-3" />
                                        Delete
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </td>
                            );
                          }
                          
                          return (
                            <td key={column.key} className={`px-6 py-4 whitespace-nowrap text-sm text-gray-900 ${column.key === 'address' ? 'max-w-xs truncate' : ''}`}>
                              {item[column.key as keyof typeof item]}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center mt-6">
              <div className="flex items-center space-x-2">
                <button className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 disabled:opacity-50">
                  &lt; Back
                </button>
                <button className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md">
                  1
                </button>
                <button className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900">
                  Next &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add New Form Modal */}
      {showAddForm && (
        <AddNewForm
          entityConfig={entityConfig}
          onBack={handleBackToList}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
