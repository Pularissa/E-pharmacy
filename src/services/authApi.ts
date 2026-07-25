const API_BASE_URL = 'https://api.epharmacy.moh.gov.rw/v1'; // Replace with your actual API endpoint

export const authApi = {
  // Patient Auth
  loginPatient: async (credentials: { emailOrPhone: string; password: string }) => {
    const res = await fetch(`${API_BASE_URL}/auth/patient/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return res.json();
  },

  registerPatient: async (data: Record<string, string>) => {
    const res = await fetch(`${API_BASE_URL}/auth/patient/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Pharmacist Auth
  loginPharmacist: async (credentials: { pharmacyName: string; rmppaLicense: string; password: string }) => {
    const res = await fetch(`${API_BASE_URL}/auth/pharmacist/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return res.json();
  },

  registerPharmacist: async (data: Record<string, string>) => {
    const res = await fetch(`${API_BASE_URL}/auth/pharmacist/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Government/Admin Auth
  registerAdmin: async (data: Record<string, string>) => {
    const res = await fetch(`${API_BASE_URL}/auth/admin/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  }
};