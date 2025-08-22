import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiBook, FiBarChart2, FiAward, FiUser, FiSettings, FiList } from 'react-icons/fi';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

export const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { href: '/dashboard', label: 'Dashboard', icon: FiHome },
    { href: '/syllabus', label: 'My Syllabus', icon: FiList },
    { href: '/study', label: 'Study Room', icon: FiBook },
    { href: '/progress', label: 'Progress', icon: FiBarChart2 },
    { href: '/achievements', label: 'Achievements', icon: FiAward },
    { href: '/profile', label: 'Profile', icon: FiUser },
    { href: '/settings', label: 'Settings', icon: FiSettings },
  ];

  return (
    <div className={cn('w-64 bg-white border-r border-gray-200 h-screen flex flex-col', className)}>
      <div className="p-6">
        <Link href="/dashboard" className="flex items-center">
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent-600">
            Studygeni
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 pb-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center px-4 py-3 text-sm font-medium rounded-md',
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <Icon className={cn('w-5 h-5 mr-3', isActive ? 'text-primary-600' : 'text-gray-500')} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
            <span className="text-primary-600 font-medium">JS</span>
          </div>
          <div>
            <p className="text-sm font-medium">John Student</p>
            <p className="text-xs text-gray-500">Level 5 Scholar</p>
          </div>
        </div>
      </div>
    </div>
  );
};