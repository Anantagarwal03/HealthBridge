import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import './LoginPage.css';

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('USER');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const navigate = useNavigate();

  const tabs = [
    { id: 'USER', label: 'User (Patient)', icon: '👤' },
    { id: 'DOCTOR', label: 'Doctor', icon: '👨‍⚕️' },
    { id: 'ADMIN', label: 'Admin', icon: '⚙️' }
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await authAPI.login(formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.role);
      navigate('/home');
    } catch (error) {
      alert('Login failed: ' + (error.response?.data?.message || 'Please check your credentials'));
    }
    setLoading(false);
  };

  if (showRegister) {
    return <RegisterForm onBack={() => setShowRegister(false)} />;
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <div className="logo-icon">🏥</div>
            <h1>HealthBridge</h1>
          </div>
          <p className="welcome-text">Welcome back! Please sign in to continue your healthcare journey.</p>
        </div>

        <div className="tab-container">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Enter your email address"
              className="input-field"
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Enter your password"
              className="input-field"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="login-button"
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Signing In...
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>

        <div className="register-link">
          <p>
            New here?{' '}
            <button
              onClick={() => setShowRegister(true)}
              className="link-button"
            >
              Register now
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

const RegisterForm = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'ROLE_USER',
    specialization: ''
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.register(formData);
      alert('Registration successful! Please login with your credentials.');
      onBack();
    } catch (error) {
      alert('Registration failed: ' + (error.response?.data?.message || 'Please try again'));
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <div className="logo-icon">🏥</div>
            <h1>HealthBridge</h1>
          </div>
          <p className="welcome-text">Create your account to get started with HealthBridge.</p>
        </div>

        <form onSubmit={handleRegister} className="login-form">
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Enter your full name"
              className="input-field"
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Enter your email address"
              className="input-field"
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Create a strong password"
              className="input-field"
            />
          </div>

          <div className="input-group">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="input-field"
            >
              <option value="ROLE_USER">Patient</option>
              <option value="ROLE_DOCTOR">Doctor</option>
              <option value="ROLE_ADMIN">Admin</option>
            </select>
          </div>

          {formData.role === 'ROLE_DOCTOR' && (
            <div className="input-group">
              <label htmlFor="specialization">Specialization</label>
              <input
                id="specialization"
                type="text"
                required
                value={formData.specialization}
                onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                placeholder="Enter your medical specialization"
                className="input-field"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="login-button"
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <div className="register-link">
          <p>
            Already have an account?{' '}
            <button onClick={onBack} className="link-button">
              Sign in here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;