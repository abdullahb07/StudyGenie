import React from 'react';
import Link from 'next/link';
import { FiBell, FiSearch, FiUpload, FiCommand } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
  showUpload?: boolean;
  onUploadClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ className, showUpload = false, onUploadClick }) => {
  return (
    <motion.header 
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={cn('header-glass py-4 px-6 sticky top-0 z-50', className)}
    >
      <div className="flex items-center justify-between">
        {/* Search Section */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center space-x-4"
        >
          <div className="relative group">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2"
            >
              <FiSearch className="text-gray-400 group-focus-within:text-primary-500 transition-colors duration-200" />
            </motion.div>
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Search anything... (⌘K)"
              className="input-search w-80 focus:w-96 transition-all duration-300"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <motion.kbd 
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs"
              >
                <FiCommand className="w-3 h-3 mr-1" />
                K
              </motion.kbd>
            </div>
          </div>
        </motion.div>

        {/* Actions Section */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center space-x-3"
        >
          {showUpload && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onUploadClick}
              className="btn btn-primary group"
            >
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <FiUpload className="w-4 h-4 mr-2" />
              </motion.div>
              Upload Materials
            </motion.button>
          )}
          
          {/* Notifications */}
          <div className="relative">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-3 rounded-xl hover:bg-gray-100/80 transition-all duration-200 group"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, repeatDelay: 2 }}
              >
                <FiBell className="w-5 h-5 text-gray-600 group-hover:text-primary-600 transition-colors duration-200" />
              </motion.div>
              {/* Notification Badge */}
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg"
              >
                <span className="text-xs font-bold text-white">3</span>
              </motion.div>
              {/* Pulse animation */}
              <motion.div 
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full"
              />
            </motion.button>
          </div>
          
          {/* Profile */}
          <Link href="/profile" className="group">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-200"
            >
              <div className="relative">
                <motion.div 
                  whileHover={{ rotate: 5 }}
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:shadow-primary-500/40 transition-all duration-200"
                >
                  <span className="text-sm font-bold text-white">JS</span>
                </motion.div>
                {/* Online status with pulse */}
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -bottom-1 -right-1 status-dot status-online"
                />
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-semibold text-gray-900 group-hover:text-primary-700 transition-colors duration-200">John</p>
                <p className="text-xs text-gray-500">Level 5 Scholar</p>
              </div>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </motion.header>
  );
};