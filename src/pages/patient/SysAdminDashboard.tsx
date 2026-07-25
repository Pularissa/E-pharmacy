import React from 'react';
import { NavShell } from '../../components/NavShell';
import { Card } from '../../components/ui/Card';
import { Settings, Server } from 'lucide-react';

export const SysAdminDashboard = () => (
  <NavShell
    portalTitle="System Infrastructure"
    navItems={[
      { label: 'System Health', path: '/sysadmin', icon: <Server className="w-4 h-4" /> },
      { label: 'Global Settings', path: '/sysadmin/settings', icon: <Settings className="w-4 h-4" /> },
    ]}
  >
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">System Performance & Logs</h2>
      <Card title="API Broker Status" subtitle="ISO 27001 Metrics">
        <p className="text-sm text-emerald-600 font-semibold">● All Services Operational</p>
      </Card>
    </div>
  </NavShell>
);