import React, { useEffect, useState } from "react";
import Header from "../Header";
import { jwtDecode } from "jwt-decode";
import Cookie from 'js-cookie'

const ManageAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState("today");
  const token = Cookie.get("jwtToken") ;
  const decodedtoken = jwtDecode(token)
  const doctorId = decodedtoken.id ;
  console.log(doctorId)

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const options = {
          method : "GET", 
          headers : {
            "Content-Type": "application/json"
          }
        }
        
        const res = await fetch(`http://localhost:3000/doctor/appointments/${doctorId}`, options);
        if(res.ok){
          const data = await res.json();
          console.log(data)
          setAppointments(data);
        }
      } catch (err) {
        console.error("Error fetching appointments:", err);
      }
    };

    fetchAppointments();
  }, []);

  const handleAction = async (id, email,  status) => {
    console.log(id)
    try {
      await fetch(`http://localhost:3000/doctor/manageappointment/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status , email}),
      });

      setAppointments(prev =>
        prev.map(app =>
          app.id === id ? { ...app, status } : app
        )
      );
    } catch (err) {
      console.error("Error updating appointment:", err);
    }
  };

  const today = new Date().toISOString().split("T")[0];


  const filteredAppointments = appointments.filter((app) => {
    if (filter === "pending") return app.status === "pending";
    if (filter === "today") return app.date === today && app.status !== "completed" ;
    if (filter === "upcoming") return app.status === "approved" && app.date > today ;
    if (filter === "completed") return app.status === "completed" || ( app.status=='approved' && app.date < today ) ;
    return true;
  });
return (
    <div className="appointments-container">
      <Header />
      <div className="appointments-header">
        <h2>Manage Appointments</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="today">Today's</option>
          <option value="upcoming">Upcoming</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {filteredAppointments.length === 0 ? (
        <p className="empty-message">No appointments found.</p>
      ) : (
        <div className="appointments-list">
          {filteredAppointments.map((appointment) => (
            <div key={appointment.id} className="appointment-card">
              <div className="appointment-info">
                <p><strong>Patient ID:</strong> {appointment.patientId}</p>
                <p><strong>Appointment ID:</strong> {appointment.id}</p>
                <p><strong>Name:</strong> {appointment.patientName}</p>
                <p><strong>Email:</strong> {appointment.email}</p>
                <p><strong>Date:</strong> {appointment.date}</p>
                <p><strong>Time:</strong> {appointment.time}</p>
                <p><strong>Symptoms:</strong> {appointment.symptoms}</p>
                <p className={`status ${appointment.status}`}>
                  <strong>Status:</strong> {appointment.status}
                </p>
              </div>
              {appointment.status === "pending" && (
                <div className="action-buttons">
                  <button className="approve" onClick={() => handleAction(appointment.id, appointment.email, "approved")}>
                    Approve
                  </button>
                  <button className="reschedule" onClick={() => handleAction(appointment.id, appointment.email, "rescheduled")}>
                    Reschedule
                  </button>
                  <button className="cancel" onClick={() => handleAction(appointment.id, appointment.email, "cancelled")}>
                    Cancel
                  </button>
                </div>
              )}
              {appointment.status === "approved" && appointment.date < today && (
                <button
                  className="complete"
                  onClick={() => handleAction(appointment.id, appointment.email, "completed")}
                >
                  Mark as Completed
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageAppointments;
