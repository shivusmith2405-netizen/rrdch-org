import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import HospitalPortal from './pages/HospitalPortal';
import CollegePortal from './pages/CollegePortal';
import PGHub from './pages/PGHub';
import FacultyHub from './pages/FacultyHub';
import Settings from './pages/Settings';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Research from './pages/Research';
import Achievements from './pages/Achievements';
import Feedback from './pages/Feedback';

const AppContent = () => {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/hospital" element={<HospitalPortal />} />
            <Route path="/college" element={<CollegePortal />} />
            <Route path="/faculties" element={<FacultyHub />} />
            <Route path="/about" element={<About />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/research" element={<Research />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/pg" element={<PGHub />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
};

function App() {
  return <AppContent />;
}

export default App;

