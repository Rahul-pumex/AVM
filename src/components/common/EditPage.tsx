'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginSuccess } from '@/store/slices/authSlice';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import { ArrowLeft, Save } from 'lucide-react';
import { EntityConfig, EntityField } from '@/config/entityConfig';
import MultiSelect from './MultiSelect';
import FileUpload from './FileUpload';

interface EditPageProps {
  entityConfig: EntityConfig;
  activePage: string;
}

export default function EditPage({ entityConfig, activePage }: EditPageProps) {
  const router = useRouter();
  const params = useParams();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mock data - in real app, this would come from API
  const mockItem = entityConfig.mockData.find(item => item.id === parseInt(params.id as string)) || {};

  useEffect(() => {
    // In real app, fetch item data from API
    setFormData(mockItem);
    setIsLoading(false);
  }, [params.id, mockItem]);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleMultiSelectChange = (fieldName: string, selectedValues: string[]) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: selectedValues
    }));
    
    // Clear error when user makes selection
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  const handleFileChange = (fieldName: string, files: File[] | null) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: files
    }));
    
    // Clear error when user uploads files
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    entityConfig.fields.forEach(field => {
      if (field.required) {
        if (field.type === 'file') {
          if (!formData[field.name] || (Array.isArray(formData[field.name]) && formData[field.name].length === 0)) {
            newErrors[field.name] = `${field.label} is required`;
          }
        } else if (!formData[field.name] || formData[field.name].trim() === '') {
          newErrors[field.name] = `${field.label} is required`;
        }
      }
      
      if (field.validation?.pattern && formData[field.name] && field.type !== 'file') {
        const regex = new RegExp(field.validation.pattern);
        if (!regex.test(formData[field.name])) {
          newErrors[field.name] = field.validation.message || `${field.label} format is invalid`;
        }
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      // Handle save functionality
      console.log('Saving item:', formData);
      setIsEditing(false);
    }
  };

  const handleBack = () => {
    router.push(entityConfig.route);
  };

  const shouldShowField = (field: EntityField): boolean => {
    if (!field.conditional) return true;
    
    const dependentValue = formData[field.conditional.dependsOn];
    return field.conditional.showWhen.includes(dependentValue);
  };

  const renderField = (field: EntityField) => {
    const commonProps = {
      name: field.name,
      value: formData[field.name] || '',
      onChange: handleInputChange,
      disabled: !isEditing,
      className: `w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed ${
        errors[field.name] ? 'border-red-500' : ''
      }`
    };

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            {...commonProps}
            rows={3}
            className={`${commonProps.className} resize-none`}
          />
        );
      
      case 'select':
        return (
          <select {...commonProps}>
            <option value="">Select {field.label.toLowerCase()}</option>
            {field.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      
      case 'multiselect':
        return (
          <MultiSelect
            name={field.name}
            value={formData[field.name] || []}
            onChange={(values) => handleMultiSelectChange(field.name, values)}
            options={field.options || []}
            placeholder={field.placeholder}
            disabled={!isEditing}
            className={commonProps.className.replace('border-gray-300', '').replace('border-red-500', '')}
          />
        );
      
      case 'datetime':
        return (
          <input
            {...commonProps}
            type="datetime-local"
          />
        );
      
      case 'file':
        return (
          <FileUpload
            name={field.name}
            value={formData[field.name] || null}
            onChange={(files) => handleFileChange(field.name, files)}
            accept={field.fileConfig?.accept}
            maxSize={field.fileConfig?.maxSize}
            multiple={field.fileConfig?.multiple}
            sources={field.fileConfig?.sources}
            placeholder={field.placeholder}
            disabled={!isEditing}
            className={errors[field.name] ? 'border-red-500' : ''}
          />
        );
      
      default:
        return (
          <input
            {...commonProps}
            type={field.type}
          />
        );
    }
  };

  if (!isAuthenticated || isLoading) {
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
          title={`View / Edit ${entityConfig.displayName.split(' ')[0]}`} 
        />
        
        <div className="p-6">
          {/* Action Buttons */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBack}
                className="flex items-center px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </button>
            </div>
            <div className="flex items-center space-x-3">
              {isEditing ? (
                <button
                  onClick={handleSave}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </button>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Edit
                </button>
              )}
            </div>
          </div>

          {/* Item Details Form */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{entityConfig.displayName.split(' ')[0]} Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                {entityConfig.fields.slice(0, Math.ceil(entityConfig.fields.length / 2)).map((field) => {
                  if (!shouldShowField(field)) return null;
                  
                  return (
                    <div key={field.name}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {field.label}
                      </label>
                      {renderField(field)}
                      {errors[field.name] && (
                        <p className="mt-1 text-sm text-red-600">{errors[field.name]}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {entityConfig.fields.slice(Math.ceil(entityConfig.fields.length / 2)).map((field) => {
                  if (!shouldShowField(field)) return null;
                  
                  return (
                    <div key={field.name}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {field.label}
                      </label>
                      {renderField(field)}
                      {errors[field.name] && (
                        <p className="mt-1 text-sm text-red-600">{errors[field.name]}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
