'use client';

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { EntityConfig, EntityField } from '@/config/entityConfig';
import MultiSelect from './MultiSelect';
import FileUpload from './FileUpload';

interface AddNewFormProps {
  entityConfig: EntityConfig;
  onBack: () => void;
  onSubmit: (formData: Record<string, any>) => void;
}

export default function AddNewForm({ entityConfig, onBack, onSubmit }: AddNewFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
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
      placeholder: field.placeholder,
      className: `w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
        errors[field.name] ? 'border-red-500' : 'border-gray-300'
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
            <option value="">{field.placeholder}</option>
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
            className={commonProps.className.replace('border-gray-300', '').replace('border-red-500', '')}
          />
        );
      
      case 'datetime':
        return (
          <input
            {...commonProps}
            type="datetime-local"
            required={field.required}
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
            className={errors[field.name] ? 'border-red-500' : ''}
          />
        );
      
      default:
        return (
          <input
            {...commonProps}
            type={field.type}
            required={field.required}
          />
        );
    }
  };

  return (
    <div 
      className="fixed inset-0 backdrop-blur-xs z-50 flex items-center justify-end animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onBack();
        }
      }}
    >
      <div className="bg-white w-[40%] h-full shadow-xl transform transition-transform duration-300 ease-in-out">
        <div className="p-6 h-full overflow-y-auto">
          <div className="flex items-center mb-6">
            <button
              onClick={onBack}
              className="mr-3 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-bold text-gray-900">Add {entityConfig.displayName.split(' ')[0]}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {entityConfig.fields.map((field) => {
              if (!shouldShowField(field)) return null;
              
              return (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {field.label} {field.required && <span className="text-red-500">*</span>}
                  </label>
                  {renderField(field)}
                  {errors[field.name] && (
                    <p className="mt-1 text-sm text-red-600">{errors[field.name]}</p>
                  )}
                </div>
              );
            })}

            <div className="flex space-x-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
              >
                Add {entityConfig.displayName.split(' ')[0]}
              </button>
              <button
                type="button"
                onClick={onBack}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
