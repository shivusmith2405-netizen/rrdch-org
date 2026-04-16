import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { usn, role, name }
  const [language, setLanguage] = useState('en'); // 'en' or 'kn'
  const navigate = useNavigate();

  const login = (usn) => {
    let role = 'patient';
    let path = '/patient';

    if (usn === '22D1234') {
      role = 'student';
      path = '/student';
    } else if (usn === 'PG5566') {
      role = 'pg';
      path = '/pg';
    }

    const userData = { usn, role, name: usn === '22D1234' ? 'Student John' : usn === 'PG5566' ? 'Dr. Sharma' : 'Valued Patient' };
    setUser(userData);
    navigate(path);
  };

  const logout = () => {
    setUser(null);
    navigate('/');
  };

  const toggleLanguage = (lang) => {
    if (lang) {
      setLanguage(lang);
    } else {
      setLanguage(prev => prev === 'en' ? 'kn' : 'en');
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, language, toggleLanguage }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
