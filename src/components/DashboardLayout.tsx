// src/components/DashboardLayout.tsx
import React from 'react';
import { NavShell, type NavItem } from './NavShell';

interface DashboardLayoutProps {
  portalTitle: string;
  sidebarTheme?: 'emerald' | 'navy' | 'dark';
  navItems: NavItem[];
  statCards: React.ReactNode;
  analyticsSection: React.ReactNode;
  tablesSection: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  portalTitle,
  navItems,
  statCards,
  analyticsSection,
  tablesSection,
}) => {
  return (
    <NavShell portalTitle={portalTitle} navItems={navItems}>
      <div className="space-y-6 max-w-[1600px] mx-auto">
        {/* Tier 1: Summary Metric Cards Bar (4 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards}
        </div>

        {/* Tier 2: Middle Analytics Grid (2/3 Left, 1/3 Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {analyticsSection}
        </div>

        {/* Tier 3: Bottom Activity Tables & Widgets (2/3 Left, 1/3 Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tablesSection}
        </div>
      </div>
    </NavShell>
  );
};