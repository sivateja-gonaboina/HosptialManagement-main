import React, { useEffect, useState } from 'react';
import Header from '../Header' ; 

import './index.css';

const AdminDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [showDoctors, setShowDoctors] = useState(false);
  const [patientsCount, setPatientsCount] = useState(0) ;
  const [selectedDoctor, setSelectedDoctor] = useState(false);
  const [doctorPatients, setDoctorPatients] = useState([]);
  const [activeAppointments, setActiveAppointments] = useState([]);

useEffect(() => {
  const fetchStats = async () => {
    try {
      const docRes = await fetch("http://localhost:3000/get-doctors-details");
      const patRes = await fetch('http://localhost:3000/get-patient-details');

      if (!docRes.ok || !patRes.ok) {
        console.error('Invalid route or server error');
        return;
      }

      const docData = await docRes.json();
      const patData = await patRes.json();
      console.log(docData.data)
      console.log(patData.data)

      setDoctors(docData);
      setPatients(patData);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  fetchStats();
}, []);


  const handleDoctorSelect = async (doctorId) => {
    const res = await fetch(`http://localhost:3000/admin/doctor/${doctorId}/details`);
    const data = await res.json();
    console.log(data)
    setPatientsCount(data.total_patients) ; 
    setActiveAppointments(data.appointments)
    setSelectedDoctor(!selectedDoctor);
  };

  return (
    <>
      <Header />
    
    <div className="admin-dashboard">
    
      <h1 className="admin-title">Admin Dashboard</h1>

      <div className="admin-stats">
        <div className="stat-card clickable" onClick={() => setShowDoctors(!showDoctors)}>
          👨‍⚕️ Doctors: {doctors.length}
        </div>
        <div className="stat-card">🧑‍💼 Patients: {patients.length}</div>
      </div>

      {showDoctors && (
        <div className="doctor-list">
          <h3>All Doctors</h3>
          {doctors.map(doc => (
            <div
              key={doc.id}
              className="doctor-card"
              onClick={() => handleDoctorSelect(doc.id)}
            >
              {doc.name} — {doc.specialization}
            </div>
          ))}
        </div>
      )}

      {selectedDoctor && (
        <div className="doctor-details">
          <h6>Total Patients Count : {patientsCount}</h6>
          <h4>Patient Details</h4>
          <ul>
            {activeAppointments.map(app=>(
                <li>
                    <h3>Patient Name : {app.patientName}</h3>
                    <p>Problem : {app.symptoms}</p>
                    <p>Appointment Date : {app.date}</p>
                    <p>Status : {app.status}</p>
                    <p>Email : {app.email}</p>
                </li>
            ))}
          </ul>
        </div>
      )}
    </div>
    </>
  );
};

export default AdminDashboard;
