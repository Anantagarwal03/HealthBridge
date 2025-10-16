import React, { useState } from 'react';
import './DoctorModal.css';

const DoctorModal = ({ doctor, onClose }) => {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const availableSlots = [
    { date: '2024-10-17', time: '10:00 AM', available: true },
    { date: '2024-10-17', time: '2:00 PM', available: false },
    { date: '2024-10-17', time: '4:00 PM', available: true },
    { date: '2024-10-18', time: '9:00 AM', available: true },
    { date: '2024-10-18', time: '11:00 AM', available: true },
    { date: '2024-10-18', time: '3:00 PM', available: false },
    { date: '2024-10-19', time: '10:00 AM', available: true },
    { date: '2024-10-19', time: '2:00 PM', available: true }
  ];

  const handleSlotSelect = (slot) => {
    if (slot.available) {
      setSelectedSlot(slot);
    }
  };

  const handleBookAppointment = () => {
    if (selectedSlot) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 2000);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="doctor-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Doctor Profile</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-content">
          <div className="doctor-profile">
            <img src={doctor.image} alt={doctor.name} className="profile-image" />
            <div className="profile-info">
              <h3>{doctor.name}</h3>
              <p className="specialization">{doctor.specialization}</p>
              <p className="experience">{doctor.experience}</p>
              <div className="rating">
                <span>⭐ {doctor.rating}</span>
              </div>
              <div className="fee">
                <span>Consultation Fee: ₹{doctor.consultationFee}</span>
              </div>
            </div>
          </div>
          
          <div className="slots-section">
            <h4>Available Slots</h4>
            <div className="slots-grid">
              {availableSlots.map((slot, index) => (
                <button
                  key={index}
                  className={`slot-btn ${
                    !slot.available ? 'unavailable' : 
                    selectedSlot === slot ? 'selected' : ''
                  }`}
                  onClick={() => handleSlotSelect(slot)}
                  disabled={!slot.available}
                >
                  <div className="slot-date">{formatDate(slot.date)}</div>
                  <div className="slot-time">{slot.time}</div>
                </button>
              ))}
            </div>
          </div>
          
          <div className="modal-actions">
            <button 
              className="book-btn"
              onClick={handleBookAppointment}
              disabled={!selectedSlot}
            >
              Book Appointment
            </button>
          </div>
        </div>
        
        {showSuccess && (
          <div className="success-toast">
            <span>✅</span>
            Appointment booked successfully with {doctor.name}!
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorModal;