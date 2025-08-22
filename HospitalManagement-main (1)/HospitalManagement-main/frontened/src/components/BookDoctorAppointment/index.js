import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './index.css';
import Header from '../Header';
// import Cookies from 'js-cookie' 
// import { jwtDecode } from 'jwt-decode';
import BookAppointmentModal from '../BookAppointmentModal'

const BookDoctorAppointment = () => {
    const location = useLocation();
    const doctor = location.state?.doctor || null;
    const [isModalOpen , setIsModalOpen] = useState(false) 
    if (!doctor) {
        <h1>No Doctor Selected. Please go back and select a doctor.</h1>;
    }

    const handleAppointmentSubmit  = async (data) => {
        console.log("Booking Details:", data);
        const appointmentData = {
            patient_name  : data.patientName , 
            patient_id : data.patientId, 
            doctor_id : data.doctorId, 
            email : data.email, 
            symptoms : data.symptoms, 
            notes : data.notes,
            date : data.date, 
            time : data.time, 
            status : data.status, 
        }

        console.log(appointmentData)

        const options = {
            method : "POST" , 
            headers : {
                "Content-Type" : "application/json" 
            },
            body : JSON.stringify(appointmentData)
        }

        const result = await fetch("http://localhost:3000/book-appointment", options) ; 
        if(result.ok){
            const data = result.json() ;
            console.log(data)
            setIsModalOpen(false)
            alert("Sucessfully Sent the Request.") 
        }
        else{
            console.log("Sorry something went wrong, try again...");
        }
    };

    return (
        <div className="appointment-container">
            <Header />
            <h3>ID : {doctor.id}</h3>
            <h2>{doctor.name}</h2>
            <p><strong>Specialization:</strong> {doctor.specialization}</p>
            <p><strong>Experience:</strong> {doctor.experience} years</p>
            <p><strong>Availability:</strong> {doctor.available_days}, {doctor.available_time}</p>
            <p><strong>Fee:</strong> ₹{doctor.consultation_fee}</p>
            <p><strong>Bio:</strong> {doctor.bio}</p>
            <h2>Contact</h2>
            <p><strong>Email: </strong>{doctor.email}</p>
            <p><strong>PhoneNo: </strong>{doctor.phone}</p>
            
            <button type = "button" onClick={() => setIsModalOpen(true)} >Book Appointment</button>
            {isModalOpen && (
        <BookAppointmentModal
          doctor={doctor}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAppointmentSubmit}
        />
      )}
        </div>
    );
};

export default BookDoctorAppointment;
