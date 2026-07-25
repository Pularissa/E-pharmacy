// src/components/NavShell.tsx
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BrandLogo } from './ui/BrandLogo';
import { LogOut, Bell, User } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

interface NavShellProps {
  portalTitle: string;
  navItems: NavItem[];
  children: React.ReactNode;
}

export const NavShell: React.FC<NavShellProps> = ({ portalTitle, navItems, children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear session tokens if needed
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-gray-50 font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-emerald-800 text-white flex flex-col justify-between p-4 shadow-md">
        <div>
          {/* Top Branding Header */}
          <div className="flex items-center gap-3 pb-6 border-b border-emerald-700/60 mb-6">
            <div className="bg-white p-1.5 rounded-lg shadow-sm">
              <BrandLogo className="h-9 w-auto" />
            </div>
            <div>
              <h1 className="font-bold text-xs leading-tight text-white uppercase tracking-wider">
                Rwanda E-Pharmacy
              </h1>
              <span className="text-[10px] text-emerald-200">{portalTitle}</span>
            </div>
          </div>

          {/* Navigation Links (Interactive Buttons) */}
          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-700/50 hover:text-white'
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer Logout Button */}
        <div className="pt-4 border-t border-emerald-700/60">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-700/50 hover:text-white rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top App Bar */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 shadow-sm">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
            {portalTitle}
          </h2>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => alert("No new notifications")}
              className="p-2 text-gray-400 hover:text-emerald-600 transition relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full"></span>
            </button>

            <div className="flex items-center gap-2 pl-4 border-l border-gray-100">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                <User className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <p className="font-semibold text-gray-800">Staff User</p>
                <p className="text-[10px] text-gray-400">Active Session</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page View Body */}
        <main className="p-6 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};