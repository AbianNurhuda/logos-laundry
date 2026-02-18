import { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAdmin = () => useContext(AdminContext);

// Hardcoded credentials (demo only)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'logos2026'
};

export const AdminProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('logos_admin_logged') === 'true';
  });
  const [adminName] = useState('Admin LOGOS');

  useEffect(() => {
    localStorage.setItem('logos_admin_logged', isLoggedIn.toString());
  }, [isLoggedIn]);

  const login = async (username, password) => {
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        setIsLoggedIn(true);
        // Optionally store token or user info if needed
        return { success: true };
      }
      return { success: false, message: data.message };
    } catch (error) {
      console.error('Login Error:', error);
      return { success: false, message: 'Gagal menghubungi server.' };
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('logos_admin_logged');
  };

  return (
    <AdminContext.Provider value={{ isLoggedIn, adminName, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};
