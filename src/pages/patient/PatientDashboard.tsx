import React from 'react';
import { NavShell } from '../../components/NavShell';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Pill, FileText} from 'lucide-react';

export const PatientDashboard = () => (
  <NavShell
    portalTitle="Patient Portal"
    navItems={[
      { label: 'Dashboard', path: '/patient', icon: <Pill className="w-4 h-4" /> },
      { label: 'Prescriptions', path: '/patient/prescriptions', icon: <FileText className="w-4 h-4" /> },
    ]}
  >
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">Welcome Back</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Active Prescriptions" subtitle="Ready for pickup">
          <p className="text-2xl font-bold text-pharmacy-700">2</p>
        </Card>
        <Card title="Recent Orders" subtitle="Fulfilled this month">
          <p className="text-2xl font-bold text-gray-800">5</p>
        </Card>
        <Card title="Status" subtitle="Verification status">
          <Badge variant="success">Verified Patient</Badge>
        </Card>
      </div>
    </div>
  </NavShell>
);