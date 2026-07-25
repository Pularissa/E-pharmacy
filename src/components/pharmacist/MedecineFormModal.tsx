import React, { useState } from "react";
import { X, Plus, Edit2 } from "lucide-react";

export interface MedicineFormData {
  id?: string;
  name: string;
  category: string;
  batchNo: string;
  expiryDate: string;
  stockQuantity: number;
  unitPriceRwf: number;
  lowStockThreshold: number;
}

interface MedicineFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: MedicineFormData) => void;
  initialData?: MedicineFormData | null;
}

const CATEGORIES = [
  "Antibiotics",
  "Pain Relief",
  "Vitamins & Supplements",
  "Diabetes",
  "Cardiovascular",
  "Respiratory",
];

const createDefaultMedicine = (): MedicineFormData => ({
  name: "",
  category: "Antibiotics",
  batchNo: `BAT${new Date().getFullYear()}${Math.floor(
    100 + Math.random() * 900
  )}`,
  expiryDate: "",
  stockQuantity: 0,
  unitPriceRwf: 0,
  lowStockThreshold: 10,
});

export const MedicineFormModal: React.FC<MedicineFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [formData, setFormData] = useState<MedicineFormData>(
    () => initialData ?? createDefaultMedicine()
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      id: initialData?.id,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xl animate-in fade-in zoom-in-95 duration-150">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-emerald-50/50 px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-emerald-100 p-2 text-emerald-800">
              {initialData ? (
                <Edit2 className="h-4 w-4" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-900">
                {initialData
                  ? "Edit Medicine Entry"
                  : "Add New Medicine Stock"}
              </h3>

              <p className="text-[11px] text-gray-500">
                Update pharmacy inventory records
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">

          {/* Medicine Name */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">
              Medicine Name & Strength
            </label>

            <input
              required
              type="text"
              placeholder="e.g. Paracetamol 500mg"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              className="w-full rounded-lg border border-emerald-200 p-2.5 text-xs outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Category & Batch */}
          <div className="grid grid-cols-2 gap-3">

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Category
              </label>

              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-emerald-200 p-2.5 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {CATEGORIES.map((category) => (
                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Batch Number
              </label>

              <input
                required
                type="text"
                value={formData.batchNo}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    batchNo: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-emerald-200 p-2.5 font-mono text-xs outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

          </div>

          {/* Stock & Price */}
          <div className="grid grid-cols-2 gap-3">

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Stock Quantity
              </label>

              <input
                required
                min={0}
                type="number"
                value={formData.stockQuantity}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stockQuantity: Number(e.target.value),
                  })
                }
                className="w-full rounded-lg border border-emerald-200 p-2.5 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Unit Price (RWF)
              </label>

              <input
                required
                min={0}
                type="number"
                value={formData.unitPriceRwf}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    unitPriceRwf: Number(e.target.value),
                  })
                }
                className="w-full rounded-lg border border-emerald-200 p-2.5 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

          </div>

          {/* Expiry & Threshold */}
          <div className="grid grid-cols-2 gap-3">

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Expiry Date
              </label>

              <input
                required
                type="date"
                value={formData.expiryDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    expiryDate: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-emerald-200 p-2.5 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Low Stock Warning Level
              </label>

              <input
                required
                min={1}
                type="number"
                value={formData.lowStockThreshold}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    lowStockThreshold: Number(e.target.value),
                  })
                }
                className="w-full rounded-lg border border-emerald-200 p-2.5 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="mt-4 flex justify-end gap-2 border-t border-gray-100 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700"
            >
              {initialData ? "Save Changes" : "Add to Inventory"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};