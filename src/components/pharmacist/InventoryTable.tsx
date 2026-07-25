import React from 'react';

export interface MedicineItem {
  id: string;
  name: string;
  batchNo: string;
  expiryDate: string;
  stock: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

const mockInventory: MedicineItem[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    batchNo: 'BAT2024051',
    expiryDate: '12/06/2026',
    stock: 120,
    status: 'In Stock',
  },
  {
    id: '2',
    name: 'Amoxicillin 250mg',
    batchNo: 'BAT2024048',
    expiryDate: '20/05/2026',
    stock: 45,
    status: 'Low Stock',
  },
  {
    id: '3',
    name: 'Vitamin C 1000mg',
    batchNo: 'BAT2024056',
    expiryDate: '15/08/2026',
    stock: 200,
    status: 'In Stock',
  },
  {
    id: '4',
    name: 'Ibuprofen 400mg',
    batchNo: 'BAT2024053',
    expiryDate: '10/04/2026',
    stock: 30,
    status: 'Low Stock',
  },
  {
    id: '5',
    name: 'Ciprofloxacin 500mg',
    batchNo: 'BAT2024042',
    expiryDate: '05/03/2026',
    stock: 0,
    status: 'Out of Stock',
  },
];

export const InventoryTable: React.FC = () => {
  const getStatusBadge = (status: MedicineItem['status']) => {
    switch (status) {
      case 'In Stock':
        return (
          <span className="inline-block px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 rounded-full">
            In Stock
          </span>
        );
      case 'Low Stock':
        return (
          <span className="inline-block px-2.5 py-0.5 text-[11px] font-semibold text-amber-600 bg-amber-50 rounded-full">
            Low Stock
          </span>
        );
      case 'Out of Stock':
        return (
          <span className="inline-block px-2.5 py-0.5 text-[11px] font-semibold text-red-600 bg-red-50 rounded-full">
            Out of Stock
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-gray-800">Recent Medicines</h3>
        <button className="text-xs text-emerald-600 font-semibold hover:underline">
          View All
        </button>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
              <th className="py-2 px-1">Medicine Name</th>
              <th className="py-2 px-1">Batch No.</th>
              <th className="py-2 px-1">Expiry Date</th>
              <th className="py-2 px-1">Stock</th>
              <th className="py-2 px-1">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {mockInventory.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="py-2.5 px-1 text-xs font-semibold text-gray-800">
                  {item.name}
                </td>
                <td className="py-2.5 px-1 text-xs text-gray-500 font-mono">
                  {item.batchNo}
                </td>
                <td className="py-2.5 px-1 text-xs text-gray-500">
                  {item.expiryDate}
                </td>
                <td className="py-2.5 px-1 text-xs font-medium text-gray-700">
                  {item.stock}
                </td>
                <td className="py-2.5 px-1">
                  {getStatusBadge(item.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};