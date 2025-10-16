import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardNavbar from './DashboardNavbar';
import WelcomeSection from './WelcomeSection';
import DoctorsList from './DoctorsList';
import AppointmentsTable from './AppointmentsTable';
import PrescriptionsList from './PrescriptionsList';
import ChatPlaceholder from './ChatPlaceholder';
import './PatientDashboard.css';

const PatientDashboard = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [patientName, setPatientName] = useState('John Doe');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    
    if (!token || role !== 'ROLE_USER') {
      navigate('/');
      return;
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'home':
        return <WelcomeSection patientName={patientName} />;
      case 'doctors':
        return <DoctorsList />;
      case 'appointments':
        return <AppointmentsTable />;
      case 'prescriptions':
        return <PrescriptionsList />;
      case 'chat':
        return <ChatPlaceholder />;
      default:
        return <WelcomeSection patientName={patientName} />;
    }
  };

  return (
    <div className="patient-dashboard">
      <DashboardNavbar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onLogout={handleLogout}
      />
      <main className="dashboard-content">
        {renderActiveSection()}
      </main>
    </div>
  );
};

export default PatientDashboard;