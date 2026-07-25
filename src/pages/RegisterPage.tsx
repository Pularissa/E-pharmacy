import React, { useState } from 'react';
import { AuthLayout } from '../components/AuthLayout';
import { PatientRegisterForm, type Role } from '../components/PatientForms';
import { PharmacistRegisterForm } from '../components/PharmacistForms';
import { Link } from 'react-router-dom';

export const RegisterPage: React.FC = () => {
  const [role, setRole] = useState<Role>('patient');

  return (
    <AuthLayout>
      {/* Brand Logo Header */}
      <div className="flex flex-col items-center justify-center mb-6">
        <img 
          src="/logo.png" 
          alt="Rwanda E-Pharmacy Logo" 
          className="h-20 w-auto object-contain mb-1" 
        />
        <p className="text-[11px] text-emerald-800 font-medium italic">
          Your Health, Just a Click Away
        </p>
      </div>

      {/* Role Switcher Tabs */}
      <div className="flex border-b border-emerald-200 mb-4 text-xs font-semibold">
        <button 
          type="button"
          onClick={() => setRole('patient')} 
          className={`pb-2 flex-1 text-center transition-colors ${
            role === 'patient' 
              ? 'border-b-2 border-emerald-600 text-emerald-800' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Patient
        </button>
        <button 
          type="button"
          onClick={() => setRole('pharmacist')} 
          className={`pb-2 flex-1 text-center transition-colors ${
            role === 'pharmacist' 
              ? 'border-b-2 border-emerald-600 text-emerald-800' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Pharmacist
        </button>
      </div>

      {/* Form Context */}
      {role === 'patient' ? (
        <PatientRegisterForm />
      ) : (
        <PharmacistRegisterForm />
      )}

      {/* Navigation Footer */}
      <div className="mt-5 text-center text-xs">
        <span className="text-gray-500">Already have an account? </span>
        <Link to="/login" className="text-emerald-700 font-bold hover:underline">
          Sign In
        </Link>
      </div>
    </AuthLayout>
  );
};