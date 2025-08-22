import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiBook, FiBarChart2, FiAward, FiUser, FiSettings, FiList, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
  gradient?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { href: '/dashboard', label: 'Dashboard', icon: FiHome, gradient: true },
    { href: '/syllabus', label: 'My Syllabus', icon: FiList },
    { href: '/study', label: 'Study Room', icon: FiBook, badge: 'AI' },
    { href: '/progress', label: 'Progress', icon: FiBarChart2 },
    { href: '/achievements', label: 'Achievements', icon: FiAward, badge: '3' },
    { href: '/profile', label: 'Profile', icon: FiUser },
    { href: '/settings', label: 'Settings', icon: FiSettings },
  ];

  return (
    <motion.div 
      initial={{ x: -280, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={cn('w-64 sidebar-gradient h-screen flex flex-col relative overflow-hidden', className)}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern opacity-50"></div>
      
      {/* Header */}
      <div className="relative p-6 pb-4">
        <Link href="/dashboard" className="flex items-center group">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:shadow-primary-500/40 transition-all duration-300"
          >
            <FiZap className="w-5 h-5 text-white" />
          </motion.div>
          <div className="ml-3">
            <motion.span 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-bold text-gradient-primary"
            >
              StudyGenie
            </motion.span>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xs text-gray-500 font-medium"
            >
              AI Learning Assistant
            </motion.div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="relative flex-1 px-4 pb-4">
        <ul className="space-y-2">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <motion.li 
                key={item.href}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index, type: "spring", stiffness: 200 }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 relative overflow-hidden',
                    isActive
                      ? 'bg-white/90 backdrop-blur-sm text-primary-700 shadow-lg shadow-primary-500/10'
                      : 'text-gray-700 hover:bg-white/60 hover:backdrop-blur-sm hover:text-gray-900 hover:shadow-md'
                  )}
                >
                  {/* Active indicator with animation */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 to-primary-700 rounded-r-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  
                  {/* Icon with gradient background for active state */}
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-all duration-200',
                      isActive 
                        ? 'bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/25' 
                        : 'bg-gray-100 group-hover:bg-white group-hover:shadow-md'
                    )}
                  >
                    <Icon className={cn(
                      'w-4 h-4 transition-colors duration-200',
                      isActive ? 'text-white' : 'text-gray-600 group-hover:text-primary-600'
                    )} />
                  </motion.div>
                  
                  <span className="flex-1 group-hover:translate-x-1 transition-transform duration-300">
                    {item.label}
                  </span>
                  
                  {/* Badge with animation */}
                  {item.badge && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.1 }}
                      className={cn(
                        'px-2 py-1 rounded-full text-xs font-bold transition-all duration-200',
                        item.badge === 'AI' 
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25' 
                          : 'bg-red-500 text-white shadow-lg shadow-red-500/25'
                      )}
                    >
                      {item.badge}
                    </motion.div>
                  )}
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile Section with animations */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="relative p-4 border-t border-white/20 backdrop-blur-sm"
      >
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center p-3 rounded-xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all duration-200 group cursor-pointer"
        >
          <div className="relative">
            <motion.div 
              whileHover={{ rotate: 5 }}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:shadow-primary-500/40 transition-all duration-200"
            >
              <span className="font-bold text-white">JS</span>
            </motion.div>
            {/* XP Level indicator with pulse animation */}
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg"
            >
              <span className="text-xs font-bold text-white">5</span>
            </motion.div>
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-semibold text-gray-900 group-hover:text-primary-700 transition-colors duration-200">John Student</p>
            <div className="flex items-center space-x-2">
              <p className="text-xs text-gray-600">Level 5 Scholar</p>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <p className="text-xs text-primary-600 font-medium">1,250 XP</p>
            </div>
          </div>
        </motion.div>
        
        {/* Study Streak Indicator */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-3 p-3 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl text-white shadow-lg"
        >
          <div className="text-xs font-medium opacity-90">Study Streak</div>
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-lg font-bold"
          >
            7 days 🔥
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};