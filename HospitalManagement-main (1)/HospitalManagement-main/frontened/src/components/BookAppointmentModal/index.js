import React, { useState } from 'react';
import Cookies from 'js-cookie'
import { jwtDecode } from 'jwt-decode';

const BookAppointmentModal = ({ doctor, onClose, onSubmit }) => {
  let [formData, setFormData] = useState({
    patientName: '',
    symptoms: '',
    date: '',
    time: '',
    notes : ''
  });

  const token = Cookies.get('jwtToken')

  if (!token) {
  console.error("Token not found");
  }

  const decodedToken = jwtDecode(token);
  const email = decodedToken.email;

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    formData = {...formData, patientId : decodedToken.id , doctorId: doctor.id , email : email , status: 'pending' }
    console.log(formData)
    onSubmit(formData);
    
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Book Appointment with Dr. {doctor.name}</h2>
        <input name="patientName" placeholder="Your Name" onChange={handleChange} />
        <input name="patientEmail" placeholder="Your Mail" value = {email} disabled />
        <input name="symptoms" placeholder="Symptoms & problems" onChange={handleChange} />
        <input name="date" type="date" onChange={handleChange} />
        <input name="time" type="time" onChange={handleChange} />
        <textarea
            name="notes"
            placeholder="Additional notes (optional)"
            onChange={handleChange}
            rows="3"
            style={{ resize: 'none', width: '100%', marginTop: '10px' }}
        />
        <div className="modal-actions">
          <button onClick={handleSubmit}>Submit</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default BookAppointmentModal;
