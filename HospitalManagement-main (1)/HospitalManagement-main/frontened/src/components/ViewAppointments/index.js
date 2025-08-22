import { useEffect, useState } from "react";
// import axios from "axios";
import Header from '../Header'
import './index.css'

const ViewAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [searchDoctor, setSearchDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

useEffect(()=>{
    const fetchData = async () =>{
        console.log("hi")
        console.log(searchDoctor)
        console.log(selectedDate)
        const params = new URLSearchParams({ doctor: searchDoctor,
  date: selectedDate, });
        const response = await fetch(`http://localhost:3000/get-all-appointments?${params.toString()}`) ;
        const data  = await response.json()
        if(response.ok){
            setAppointments(data)
            console.log(data)
        }
        else{
            console.log("Error in finding the data.....")
        }
    }

    fetchData() ;
}, [searchDoctor, selectedDate] ) ;

  return (
    
    <div className="p-6">
      <Header />
      <h2 className="text-xl font-bold mb-4">Appointments</h2>
      <div className="flex gap-4 mb-4 m-2">
        <input
          type="text"
          placeholder="Search Doctor"
          value={searchDoctor}
          onChange={(e) => setSearchDoctor(e.target.value)}
          className="border p-2 rounded w-1/3"
        />
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border p-2 rounded"
        />
      </div>
      <div className="appointments-container">
  <table className="appointments-table">
    <thead>
      <tr>
        <th>Patient</th>
        <th>Doctor</th>
        <th>Date</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {appointments.map((a) => (
        <tr key={a.id}>
          <td>{a.patientName}</td>
          <td>{a.doctorName}</td>
          <td>{a.date}</td>
          <td>
            <span
              className={`status-badge ${
                a.status === "Confirmed" ? "status-confirmed" : "status-pending"
              }`}
            >
              {a.status}
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </div>
  );
};

export default ViewAppointments;
