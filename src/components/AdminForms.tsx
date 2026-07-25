import React, { useState } from 'react';
import { authApi } from '../services/authApi';

export const AdminRegisterForm: React.FC = () => {
  const [formData, setFormData] = useState({ governmentId: '', officialEmail: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    authApi.registerAdmin(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <h2 className="text-sm font-bold text-gray-900">Sign up</h2>
        <p className="text-xs text-gray-500 mb-2">Administrators</p>
      </div>

      {/* Notice Banner matching design */}
      <div className="bg-purple-50 border border-purple-200 rounded-md p-2.5 text-[11px] text-purple-700">
        Government portal access is by invitation only. Contact the Ministry of Health ICT department to request credentials.
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Government ID</label>
        <input 
          type="text" 
          value={formData.governmentId}
          onChange={(e) => setFormData({ ...formData, governmentId: e.target.value })}
          className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Official Email</label>
        <input 
          type="email" 
          value={formData.officialEmail}
          onChange={(e) => setFormData({ ...formData, officialEmail: e.target.value })}
          className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
        <input 
          type="password" 
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
          required
        />
      </div>

      <button type="submit" className="w-full py-2.5 bg-emerald-400 hover:bg-emerald-500 text-gray-800 text-xs font-semibold rounded-md transition mt-2">
        Continue
      </button>
    </form>
  );
};