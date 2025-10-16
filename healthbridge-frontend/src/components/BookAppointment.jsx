import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { appointmentAPI } from '../services/api';

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    specialization: '',
    dateTime: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const specializations = [
    'Cardiology', 'Neurology', 'Orthopedics', 
    'Gastroenterology', 'Oncology', 'Nephrology',
    'Dermatology', 'Pediatrics', 'Psychiatry'
  ];

  useEffect(() => {
    // Pre-fill specialization if coming from specialty card click
    if (location.state?.specialty) {
      setFormData(prev => ({ ...prev, specialization: location.state.specialty }));
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await appointmentAPI.bookBySpecialization({
        specialization: formData.specialization,
        dateTime: formData.dateTime
      });
      
      alert('Appointment booked successfully! You will receive a confirmation email shortly.');
      navigate('/my-appointments');
    } catch (error) {
      alert('Booking failed: ' + (error.response?.data?.message || 'Please try again'));
    }
    
    setLoading(false);
  };

  const handleBack = () => {
    navigate('/home');
  };

  // Get minimum date (today)
  const today = new Date();
  const minDate = today.toISOString().slice(0, 16);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={handleBack}
              className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Back to Home
            </button>
            <h1 className="text-xl font-bold text-gray-800">Book Appointment</h1>
            <div></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">📅</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Book Your Appointment</h2>
              <p className="text-gray-600">Schedule a consultation with our expert doctors</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Specialization */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Medical Specialization *
                </label>
                <select
                  value={formData.specialization}
                  onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a specialization</option>
                  {specializations.map(spec => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              {/* Date and Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Date & Time *
                </label>
                <input
                  type="datetime-local"
                  value={formData.dateTime}
                  onChange={(e) => setFormData({...formData, dateTime: e.target.value})}
                  min={minDate}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  Please select your preferred appointment time. Our team will confirm availability.
                </p>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Please describe your symptoms or reason for consultation..."
                />
              </div>

              {/* Important Information */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Important Information:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Appointments are subject to doctor availability</li>
                  <li>• You will receive a confirmation email within 24 hours</li>
                  <li>• Please arrive 15 minutes before your scheduled time</li>
                  <li>• Bring a valid ID and insurance information</li>
                </ul>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Booking Appointment...' : 'Book Appointment'}
              </button>
            </form>

            {/* Contact Information */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-2">Need help booking your appointment?</p>
              <div className="flex justify-center space-x-4 text-sm">
                <span className="text-blue-600">📞 1-800-HEALTH</span>
                <span className="text-blue-600">✉️ support@healthbridge.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;