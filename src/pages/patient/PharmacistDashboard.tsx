// src/pages/PharmacistDashboard.tsx
import React, { useState } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { StatCard } from '../../components/ui/StatCard';
import { InventoryTable } from '../../components/pharmacist/InventoryTable';
import { MedicineFormModal, type MedicineFormData } from '../../components/pharmacist/MedecineFormModal';
import { LayoutDashboard, AlertTriangle, Clock, DollarSign, Plus } from 'lucide-react';

export const PharmacistDashboard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddMedicine = (data: MedicineFormData) => {
    alert(`Added medicine: ${data.name}`);
  };

  // 1. Metric Cards Row
  const statCards = (
    <>
      <StatCard 
        title="Total Medicines" 
        value="2,456" 
        subtitle="All medicines" 
        icon={<LayoutDashboard className="w-4 h-4" />} 
      />
      <StatCard 
        title="Low Stock" 
        value="42" 
        subtitle="Need attention" 
        icon={<AlertTriangle className="w-4 h-4 text-amber-600" />} 
        iconBgColor="bg-amber-50 text-amber-600"
      />
      <StatCard 
        title="Expired" 
        value="16" 
        subtitle="Expired medicines" 
        icon={<Clock className="w-4 h-4 text-red-600" />} 
        iconBgColor="bg-red-50 text-red-600"
      />
      <StatCard 
        title="Today's Sales" 
        value="$2,850" 
        trend="+12.5% from yesterday" 
        icon={<DollarSign className="w-4 h-4" />} 
      />
    </>
  );

  // 2. Middle Chart & Distribution Section
  const analyticsSection = (
    <>
      {/* Inventory Overview Chart Container */}
      <div className="lg:col-span-2 bg-white rounded-xl p-5 border border-gray-100 shadow-sm min-h-[280px]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-gray-800">Inventory Overview</h3>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> In Stock
            </span>
            <span className="flex items-center gap-1.5 text-amber-500 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Low Stock
            </span>
          </div>
        </div>
        {/* Placeholder / Recharts Line Graph Area */}
        <div className="h-52 bg-emerald-50/30 rounded-lg border border-dashed border-emerald-200 flex items-center justify-center text-emerald-700 text-xs font-semibold">
          📈 Inventory Line Chart Render Area
        </div>
      </div>

      {/* Medicine Categories Breakdown Container */}
      <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm min-h-[280px]">
        <h3 className="text-sm font-bold text-gray-800 mb-4">Medicine Categories</h3>
        <div className="h-52 bg-gray-50 rounded-lg border border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-500 text-xs gap-2">
          <div className="w-24 h-24 rounded-full border-8 border-emerald-500 border-t-blue-500 border-r-amber-400 flex items-center justify-center font-bold text-gray-800">
            2,456
          </div>
          <span>Category Share Donut Chart</span>
        </div>
      </div>
    </>
  );

  // 3. Bottom Table & Alerts Section
  const tablesSection = (
    <>
      {/* Recent Medicines Table (Takes 2 columns) */}
      <div className="lg:col-span-2">
        <InventoryTable />
      </div>

      {/* Stock Alerts Widget (Takes 1 column) */}
      <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-gray-800">Stock Alerts</h3>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1 px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Stock
          </button>
        </div>

        <div className="space-y-3">
          <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-amber-900">Amoxicillin 250mg</p>
              <p className="text-[11px] text-amber-700">Only 45 left in stock</p>
            </div>
          </div>

          <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-amber-900">Ibuprofen 400mg</p>
              <p className="text-[11px] text-amber-700">Only 30 left in stock</p>
            </div>
          </div>

          <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-red-900">Ciprofloxacin 500mg</p>
              <p className="text-[11px] text-red-700">Out of Stock</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <DashboardLayout
        portalTitle="Pharmacy Inventory Dashboard"
        navItems={[
          { label: 'Dashboard', path: '/pharmacist', icon: <LayoutDashboard className="w-4 h-4" /> },
        ]}
        statCards={statCards}
        analyticsSection={analyticsSection}
        tablesSection={tablesSection}
      />

      <MedicineFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddMedicine}
      />
    </>
  );
};