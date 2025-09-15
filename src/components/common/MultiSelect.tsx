'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';

interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectProps {
  name: string;
  value: string[];
  onChange: (values: string[]) => void;
  options: MultiSelectOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export default function MultiSelect({
  name,
  value = [],
  onChange,
  options,
  placeholder = 'Select options',
  disabled = false,
  className = ''
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle option selection
  const handleOptionClick = (optionValue: string) => {
    if (value.includes(optionValue)) {
      // Remove if already selected
      onChange(value.filter(v => v !== optionValue));
    } else {
      // Add if not selected
      onChange([...value, optionValue]);
    }
  };

  // Handle tag removal
  const handleTagRemove = (optionValue: string) => {
    onChange(value.filter(v => v !== optionValue));
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isOpen]);

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Input Field */}
      <div
        className={`
          w-full px-3 py-2 border rounded-md cursor-pointer
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
          ${isOpen ? 'border-blue-500' : 'border-gray-300'}
        `}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1 flex-1">
            {value.length > 0 ? (
              value.map((selectedValue) => {
                const option = options.find(opt => opt.value === selectedValue);
                return (
                  <span
                    key={selectedValue}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {option?.label}
                    {!disabled && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTagRemove(selectedValue);
                        }}
                        className="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-blue-200"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                );
              })
            ) : (
              <span className="text-gray-500">{placeholder}</span>
            )}
          </div>
          <ChevronDown 
            className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          />
        </div>
      </div>

             {/* Dropdown */}
       {isOpen && !disabled && (
         <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
           {/* Options List */}
           {options.map((option) => {
             const isSelected = value.includes(option.value);
             return (
               <div
                 key={option.value}
                 className={`
                   px-3 py-2 cursor-pointer text-sm hover:bg-gray-100
                   ${isSelected ? 'bg-blue-50 text-blue-600' : 'text-gray-900'}
                 `}
                 onClick={() => handleOptionClick(option.value)}
               >
                 <div className="flex items-center">
                   <input
                     type="checkbox"
                     checked={isSelected}
                     onChange={() => {}} // Handled by parent div click
                     className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                     onClick={(e) => e.stopPropagation()}
                   />
                   {option.label}
                 </div>
               </div>
             );
           })}
         </div>
       )}
    </div>
  );
}
