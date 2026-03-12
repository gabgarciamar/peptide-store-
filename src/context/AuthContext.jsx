import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const DEMO_USER = {
  id: 'usr_001',
  name: 'Dr. Alex Morgan',
  email: 'alex.morgan@researchlab.edu',
  institution: 'State University Research Institute',
  avatar: 'https://placehold.co/80x80/0ea5e9/ffffff?text=AM',
  memberSince: '2023-01-15',
  orders: [
    {
      id: 'ORD-2024-1042',
      date: '2025-02-14',
      status: 'delivered',
      statusLabel: 'Delivered',
      items: [
        { name: 'Semaglutide', size: '5mg', qty: 2, price: 89.99 },
        { name: 'BPC-157', size: '5mg', qty: 1, price: 54.99 },
      ],
      total: 234.97,
      tracking: 'USPS1234567890',
      address: '123 Research Drive, Lab Building B, New York, NY 10001',
    },
    {
      id: 'ORD-2024-0987',
      date: '2025-01-08',
      status: 'delivered',
      statusLabel: 'Delivered',
      items: [
        { name: 'Tirzepatide', size: '5mg', qty: 1, price: 109.99 },
        { name: 'Ipamorelin', size: '5mg', qty: 2, price: 44.99 },
      ],
      total: 199.97,
      tracking: 'USPS0987654321',
      address: '123 Research Drive, Lab Building B, New York, NY 10001',
    },
    {
      id: 'ORD-2025-0043',
      date: '2025-03-01',
      status: 'shipped',
      statusLabel: 'In Transit',
      items: [
        { name: 'CJC-1295', size: '10mg', qty: 1, price: 49.99 },
        { name: 'Semax', size: '30mg', qty: 2, price: 44.99 },
      ],
      total: 139.97,
      tracking: 'USPS1122334455',
      address: '123 Research Drive, Lab Building B, New York, NY 10001',
    },
    {
      id: 'ORD-2025-0071',
      date: '2025-03-10',
      status: 'processing',
      statusLabel: 'Processing',
      items: [
        { name: 'TB-500', size: '5mg', qty: 2, price: 64.99 },
      ],
      total: 129.98,
      tracking: null,
      address: '123 Research Drive, Lab Building B, New York, NY 10001',
    },
  ],
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    return localStorage.getItem('loggedIn') === 'true' ? DEMO_USER : null;
  });

  const login = (email, password) => {
    // Demo login — accept any non-empty credentials
    if (email && password) {
      setUser(DEMO_USER);
      localStorage.setItem('loggedIn', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('loggedIn');
  };

  const addOrder = (order) => {
    setUser(prev => ({
      ...prev,
      orders: [order, ...prev.orders],
    }));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
