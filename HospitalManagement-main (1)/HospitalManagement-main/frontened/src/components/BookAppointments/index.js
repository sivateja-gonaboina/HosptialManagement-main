import './index.css'
import Header from '../Header'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const BookAppointment = () =>{
  const [doctors, setDoctors] = useState([]);
    const navigate = useNavigate() ;
    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const result = await fetch("http://localhost:3000/get-doctors-details");
                if (result.ok) {
                    const data = await result.json(); 
                    console.log(data)
                    setDoctors(data);
                    
                } else {
                    console.log("Something went wrong.. Try again....");
                }
            } catch (error) {
                console.error("Error fetching doctors:", error);
            }
        };

        fetchDoctors();
    }, []);

    const onClickAppointment = (doctor) => {
        console.log("naveen")
        console.log(doctor)
        navigate('/book-doctor-appointment', { state: { doctor } });
    }

    return(
        <div  className="appointment-container">
            <Header/>
            <h1 className='title'>Appointments</h1>
            <ul className="doctors-list">
                {doctors.map((doctor) => (
                    <li key={doctor.id} className="doctor-card">
                        <h2 className="doctor-name">{doctor.name}</h2>
                        <p className="doctor-specialty">{doctor.specialization}</p>
                        <button className="book-btn" onClick={() =>{onClickAppointment(doctor)}}>See More Details....</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default BookAppointment