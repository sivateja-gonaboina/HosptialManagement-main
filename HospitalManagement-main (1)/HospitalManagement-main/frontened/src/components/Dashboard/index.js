import Header from '../Header'
import Cookie from 'js-cookie'
import { jwtDecode } from 'jwt-decode'
import './index.css'
import { useEffect, useState } from 'react'

const Dashboard = () =>{

  const [appointments, setAppointments] = useState([]);
  const token = Cookie.get("jwtToken") ;
  const decodedtoken = jwtDecode(token)
  const role = decodedtoken.role
  const doctorId = decodedtoken.id ;
  console.log(doctorId)

  const [pendingAppointments, setPendingAppointments] = useState(0) ;
  const [upcomingAppointments, setUpcomingAppointments] = useState(0) ;
  const [completedAppointments, setCompletedAppointments] = useState(0) ;

  
  const [showPending, setShowPending] = useState(false);
  const [showUpcoming, setShowUpcoming] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const options = {
          method : "GET", 
          headers : {
            "Content-Type": "application/json"
          }
        }
        const today = new Date().toISOString().split("T")[0];
        
        const res = await fetch(`http://localhost:3000/doctor/appointments/${doctorId}`, options);
        if(res.ok){
          const data = await res.json();
          console.log(data)
          setAppointments(data);
          setPendingAppointments(data.filter(a => a.status === "pending")) 
          setUpcomingAppointments(data.filter(a => a.status === "approved" && a.date > today)) 
          setCompletedAppointments( data.filter(a => a.status === "approved" && a.date < today)) 
        }
      } catch (err) {
        console.error("Error fetching appointments:", err);
      }
    };

    fetchAppointments();
  }, []);
   
    return (
        <> 
        <Header />
        {role == 'doctor' &&    <div className="dashboard-container">
          <h1 className="dashboard-title">Total Appointment : {appointments.length}</h1>

          <h2 className="dashboard-section" onClick={() => setShowPending(!showPending)}>
            Pending Appointments : {pendingAppointments.length}
          </h2>
          {showPending && (
            <ul className="dashboard-list">
              {pendingAppointments.map(app => (
                <li className="dashboard-item" key={app.id}>
                  {app.patientName} — {app.date} at {app.time}
                </li>
              ))}
            </ul>
          )}

          <h2 className="dashboard-section" onClick={() => setShowUpcoming(!showUpcoming)}>
            Upcoming Appointments : {upcomingAppointments.length}
          </h2>
          {showUpcoming && (
            <ul className="dashboard-list">
              {upcomingAppointments.map(app => (
                <li className="dashboard-item" key={app.id}>
                  {app.patientName} — {app.date} at {app.time}
                </li>
              ))}
            </ul>
          )}

          <h2 className="dashboard-section" onClick={() => setShowCompleted(!showCompleted)}>
            Completed Appointments : {completedAppointments.length}
          </h2>
          {showCompleted && (
            <ul className="dashboard-list">
              {completedAppointments.map(app => (
                <li className="dashboard-item" key={app.id}>
                  {app.patientName} — {app.date} at {app.time}
                </li>
              ))}
            </ul>
          )}
        </div>
      }
        
    </>
  );
}

export default Dashboard

//{ id: user.id, email: user.email,  role: user.role, username : user.name }