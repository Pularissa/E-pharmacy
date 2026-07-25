import React from 'react';
import { NavShell } from '../../components/NavShell';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ShieldCheck, Users } from 'lucide-react';

export const AdminDashboard = () => (
  <NavShell
    portalTitle="Government Oversight Portal"
    navItems={[
      { label: 'Approvals', path: '/admin', icon: <ShieldCheck className="w-4 h-4" /> },
      { label: 'Licensed Registries', path: '/admin/registries', icon: <Users className="w-4 h-4" /> },
    ]}
  >
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">Ministry Oversight & License Approvals</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Pending Licenses" subtitle="Requires RMPPA review">
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm font-medium">Kigali Central Pharmacy</span>
            <Badge variant="warning">Under Review</Badge>
          </div>
        </Card>
      </div>
    </div>
  </NavShell>
);