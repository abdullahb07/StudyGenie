import React from 'react';
import Link from 'next/link';
import { FiBell, FiSearch, FiUpload } from 'react-icons/fi';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
  showUpload?: boolean;
  onUploadClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ className, showUpload = false, onUploadClick }) => {
  return (
    <header className={cn('bg-white border-b border-gray-200 py-4 px-6', className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {showUpload && (
            <button
              onClick={onUploadClick}
              className="flex items-center text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              <FiUpload className="mr-1" />
              Upload Materials
            </button>
          )}
          
          <div className="relative">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <FiBell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
          
          <Link href="/profile" className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center mr-2">
              <span className="text-xs font-medium text-primary-600">JS</span>
            </div>
            <span className="text-sm font-medium text-gray-700">John</span>
          </Link>
        </div>
      </div>
    </header>
  );
};