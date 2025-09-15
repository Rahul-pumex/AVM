'use client';

import React, { useState, useRef, useEffect } from 'react';
import { CloudUpload, X, FileText, Image, File } from 'lucide-react';

interface FileUploadProps {
  name: string;
  value: File[] | null;
  onChange: (files: File[] | null) => void;
  accept?: string;
  maxSize?: string;
  multiple?: boolean;
  sources?: ('device' | 'dropbox')[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({
  name,
  value = null,
  onChange,
  accept = '.jpg,.png,.pdf,.doc,.docx',
  maxSize = '25MB',
  multiple = true,
  sources = ['device', 'dropbox'],
  placeholder = 'Upload file, browse from device, or select from Dropbox',
  className = '',
  disabled = false
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [showSourceOptions, setShowSourceOptions] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cleanup object URLs when component unmounts or files change
  useEffect(() => {
    return () => {
      if (value) {
        value.forEach(file => {
          if (file.type.startsWith('image/')) {
            URL.revokeObjectURL(URL.createObjectURL(file));
          }
        });
      }
    };
  }, [value]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (disabled) return;
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  };

  const handleFiles = (newFiles: File[]) => {
    if (disabled) return;

    const validFiles = newFiles.filter(file => {
      // Check file size (assuming maxSize is like "25MB")
      const maxSizeBytes = parseInt(maxSize) * 1024 * 1024; // Convert MB to bytes
      if (file.size > maxSizeBytes) {
        alert(`File ${file.name} is too large. Maximum size is ${maxSize}.`);
        return false;
      }
      return true;
    });

    if (validFiles.length > 0) {
      if (multiple) {
        const currentFiles = value || [];
        onChange([...currentFiles, ...validFiles]);
      } else {
        onChange(validFiles);
      }
    }
  };

  const removeFile = (index: number) => {
    if (disabled) return;
    
    const currentFiles = value || [];
    const newFiles = currentFiles.filter((_, i) => i !== index);
    onChange(newFiles.length > 0 ? newFiles : null);
  };

  const getFileIcon = (file: File) => {
    const type = file.type;
    if (type.startsWith('image/')) {
      return <Image className="w-4 h-4" />;
    } else if (type.includes('pdf')) {
      return <FileText className="w-4 h-4" />;
    } else {
      return <File className="w-4 h-4" />;
    }
  };

  const getFilePreview = (file: File) => {
    const type = file.type;
    if (type.startsWith('image/')) {
      return (
        <img
          src={URL.createObjectURL(file)}
          alt={file.name}
          className="w-12 h-12 object-cover rounded border"
        />
      );
    } else {
      return (
        <div className="w-12 h-12 bg-gray-100 rounded border flex items-center justify-center">
          {getFileIcon(file)}
        </div>
      );
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDeviceUpload = () => {
    if (disabled) return;
    fileInputRef.current?.click();
  };

  const handleDropboxUpload = () => {
    if (disabled) return;
    // For now, we'll just show an alert. In a real app, you'd integrate with Dropbox API
    alert('Dropbox integration would be implemented here. For now, please use "Browse Files" to upload from your device.');
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Upload Options - Small individual buttons */}
      <div className="flex gap-2 mb-3">
        <button
          type="button"
          onClick={handleDeviceUpload}
          disabled={disabled}
          className="px-3 py-1.5 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Browse Files
        </button>
        {sources.includes('dropbox') && (
          <button
            type="button"
            onClick={handleDropboxUpload}
            disabled={disabled}
            className="px-3 py-1.5 bg-gray-600 text-white rounded text-xs hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Select from Dropbox
          </button>
        )}
      </div>

      {/* File Upload Area */}
      <div
        className={`
          relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
          ${isDragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && handleDeviceUpload()}
      >
        <CloudUpload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
        <p className="text-sm text-gray-600 mb-2">{placeholder}</p>
        <p className="text-xs text-gray-500">
          Format: {accept.replace(/\./g, '').replace(/,/g, ', ')}. Max file size {maxSize}
        </p>
        
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInput}
          className="hidden"
        />
      </div>

      {/* Uploaded Files List */}
      {value && value.length > 0 && (
        <div className="mt-4 space-y-2">
          {value.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-md border"
            >
              <div className="flex items-center space-x-3">
                {getFilePreview(file)}
                <div>
                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                </div>
              </div>
              {!disabled && (
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
