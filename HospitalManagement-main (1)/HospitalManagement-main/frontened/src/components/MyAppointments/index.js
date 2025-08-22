import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from 'js-cookie';
import Header from "../Header";
import "./index.css";
import { jwtDecode } from "jwt-decode";

const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const navigate = useNavigate();
    const token = Cookies.get('jwtToken')
    const decodedtoken = jwtDecode(token)
    const patientId = decodedtoken.id 
    console.log(patientId)
    
    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await fetch(`http://localhost:3000/my-appointments/${patientId}`); // Replace with dynamic patient ID
                if (response.ok) {
                    const data = await response.json();
                    console.log(data)
                    setAppointments(data);
                } else {
                    console.log("Failed to fetch appointments");
                }
            } catch (error) {
                console.error("Error fetching appointments:", error);
            }
        };

        fetchAppointments();
    }, []);

    return (
        <div className="appointment-container">
            <Header />
            <h1 className="title">My Appointments</h1>
            {appointments.map((appt) =>
               ( 
               <li key={appt.appointmentId} className="appointment-card">
              <h3>Dr. {appt.doctorName} ({appt.specialization})</h3>
              <p><strong>Date:</strong> {appt.date}</p>
              <p><strong>Time:</strong> {appt.time}</p>
              <p><strong>Symptoms:</strong> {appt.symptoms}</p>
              <p><strong>Notes:</strong> {appt.notes || "None"}</p>
              <p><strong>Status:</strong> {appt.status}</p>
            </li>
            ))}
        </div>
    );
};

export default MyAppointments;
