// src/components/PharmacistForms.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const PharmacistLoginForm: React.FC = () => {
  const [licenseNumber, setLicenseNumber] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/pharmacist');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <h2 className="text-sm font-bold text-gray-900">Sign in</h2>
        <p className="text-xs text-gray-500 mb-3">Inscreen as a Pharmacist</p>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          Pharmacy License No. / Email
        </label>
        <input 
          type="text" 
          value={licenseNumber}
          onChange={(e) => setLicenseNumber(e.target.value)}
          placeholder="RPH-102948"
          className="w-full p-2 border border-emerald-200 rounded-md text-xs focus:ring-1 focus:ring-emerald-500 bg-white outline-none"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          Password
        </label>
        <input 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border border-emerald-200 rounded-md text-xs focus:ring-1 focus:ring-emerald-500 bg-white outline-none"
          required
        />
      </div>

      <button 
        type="submit" 
        className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold rounded-md transition mt-2 shadow-sm"
      >
        Sign In to Portal &rarr;
      </button>
    </form>
  );
};

export const PharmacistRegisterForm: React.FC = () => {
  const [formData, setFormData] = useState({
    pharmacyName: '',
    licenseNumber: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match");
      return;
    }
    alert('Pharmacist registration submitted for approval!');
    navigate('/login');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <h2 className="text-sm font-bold text-gray-900">Sign up</h2>
        <p className="text-xs text-gray-500 mb-3">Register Pharmacy Account</p>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Pharmacy Name</label>
        <input 
          type="text" 
          placeholder="Kigali Health Pharmacy"
          value={formData.pharmacyName}
          onChange={(e) => setFormData({ ...formData, pharmacyName: e.target.value })}
          className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">License No.</label>
          <input 
            type="text" 
            placeholder="RPH-102948"
            value={formData.licenseNumber}
            onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
            className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
          <input 
            type="tel" 
            placeholder="+250..."
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Official Email</label>
        <input 
          type="email" 
          placeholder="pharmacy@domain.rw"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Confirm Password</label>
        <input 
          type="password" 
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
          required
        />
      </div>

      <button 
        type="submit" 
        className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold rounded-md transition mt-2 shadow-sm"
      >
        Submit Registration
      </button>
    </form>
  );
};