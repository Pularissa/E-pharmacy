import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

// Portal Dashboards
import { PatientDashboard } from './pages/patient/PatientDashboard';
import { PharmacistDashboard } from './pages/patient/PharmacistDashboard';
import { AdminDashboard } from './pages/patient/AdminDashboard';
import { SysAdminDashboard } from './pages/patient/SysAdminDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* 4 Portal Routes */}
        <Route path="/patient/*" element={<PatientDashboard />} />
        <Route path="/pharmacist/*" element={<PharmacistDashboard />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/sysadmin/*" element={<SysAdminDashboard />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}