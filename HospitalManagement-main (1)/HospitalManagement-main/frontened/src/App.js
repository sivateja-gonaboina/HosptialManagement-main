import logo from './logo.svg';
import './App.css';
import HomePage from './components/HomePage';
import {BrowserRouter as Router, Route,  Routes} from 'react-router-dom'
import LoginPage from './components/LoginPage';
import Registration from './components/Registration';
import WelcomePage from './components/WelcomePage';
import SetPassword from './components/SetPassword';
import About from './components/About';
import BookAppointment from './components/BookAppointments';
import MyAppointments from './components/MyAppointments';
import Dashboard from './components/Dashboard';
import BookDoctorAppointment from './components/BookDoctorAppointment'
import ManageAppointments from './components/ManageAppointments';
import DoctorProfile from './components/DoctorProfile';
import AdminDashboard from './components/AdminDashboard';
import ViewAppointments from './components/ViewAppointments';

function App() {
  return (
    <div className="App">
    <Router>
        <Routes>
          <Route path='/' element = {<HomePage/>} />
          <Route path='/register' element = {<Registration/>} />
          <Route path='/login' element = {<LoginPage/>} />
          <Route path='/welcome' element = {<WelcomePage/>} />
          <Route path = "/setpassword-link"  element = {<SetPassword/>}/>
          <Route path = '/about' element = {<About/>} />
          <Route path = "/book-appointments" element = {<BookAppointment/>} />
          <Route path = "/my-appointments/:patient_id" element = {<MyAppointments/>} />
          <Route path = "/my-profile" element = {<DoctorProfile/>} />
          <Route path='/dashboard' element = {<Dashboard/>} />
          <Route path = "/book-doctor-appointment" element = {<BookDoctorAppointment/>} />
          <Route  path = "/manage-appointments" element = {<ManageAppointments/>} />
          <Route exact path="/admin-dashboard" element = {<AdminDashboard/>}/>
          <Route path = "/view-appointments" element = {<ViewAppointments />} />
        </Routes>
      </Router>
  </div>
  );
}

export default App;
