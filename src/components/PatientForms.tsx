import React, { useState } from 'react';
import { authApi } from '../services/authApi';

export type Role = 'patient' | 'pharmacist';

interface PatientLoginFormProps {
  onSwitchRole?: (role: Role) => void;
}

export const PatientLoginForm: React.FC<PatientLoginFormProps> = ({ onSwitchRole }) => {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authApi.loginPatient({ emailOrPhone, password });
      alert('Login successful!');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <h2 className="text-sm font-bold text-gray-900">Sign in</h2>
        <p className="text-xs text-gray-500 mb-3">Inscreen as a Patient</p>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Email or Phone</label>
        <input 
          type="text" 
          value={emailOrPhone}
          onChange={(e) => setEmailOrPhone(e.target.value)}
          placeholder="dame@gmail.com"
          className="w-full p-2 border border-emerald-200 rounded-md text-xs focus:ring-1 focus:ring-emerald-500 bg-white outline-none"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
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
        className="w-full py-2.5 bg-emerald-400 hover:bg-emerald-500 text-gray-800 text-xs font-semibold rounded-md transition mt-2"
      >
        Continue &rarr;
      </button>

      {onSwitchRole && (
        <div className="text-center mt-3">
          <button
            type="button"
            onClick={() => onSwitchRole('pharmacist')}
            className="text-xs text-emerald-700 hover:underline font-medium"
          >
            Are you a pharmacist? Switch to Pharmacist Login
          </button>
        </div>
      )}
    </form>
  );
};

export const PatientRegisterForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    dob: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match");
      return;
    }
    await authApi.registerPatient(formData);
    alert('Registration submitted successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <h2 className="text-sm font-bold text-gray-900">Sign up</h2>
        <p className="text-xs text-gray-500 mb-3">Inscreen as a Patient</p>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
        <input 
          type="text" 
          placeholder="dame@gmail.com"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
          <input 
            type="tel" 
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Date of Birth</label>
          <input 
            type="date" 
            value={formData.dob}
            onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
            className="w-full p-2 border border-emerald-200 rounded-md text-xs bg-white outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Email address</label>
        <input 
          type="email" 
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
        className="w-full py-2.5 bg-emerald-400 hover:bg-emerald-500 text-gray-800 text-xs font-semibold rounded-md transition mt-2"
      >
        Create Account
      </button>
    </form>
  );
};