import './index.css'
import {jwtDecode} from 'jwt-decode'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import DoctorRegistrationModal from '../DoctorRegistrationModal'

const Header = () =>{
    const [showModal, setModal]  = useState(false)
    const token = Cookies.get("jwtToken")
    const decodedtoken = jwtDecode(token)
    const role = decodedtoken.role
    const navigate = useNavigate()

    const onClickLogout = () =>{
        Cookies.remove("jwtToken")
        navigate('/')
    }

    const closeModal = () =>{
        setModal(false)
    }

    return (
        <div className='header-con'>
            <img src = "https://marketplace.canva.com/EAE8eSD-Zyo/1/0/1600w/canva-blue%2C-white-and-green-medical-care-logo-oz1ox2GedbU.jpg" className='logo' onClick={()=>{navigate('/welcome')}} />
            {role === 'admin' && 
                <nav className='nav-items'>
                    <li className='nav-item' onClick={() =>{navigate('/welcome')}}>Home</li>
                    <li className='nav-item' onClick={() =>{navigate('/admin-dashboard')}}>DashBoard</li>
                    <li className='nav-item' onClick={()=>{setModal(true)}}>Add Doctors</li>
                    <li className='nav-item' onClick = {()=>{navigate("/view-appointments")}}>View Appointments</li>
                    <li className='nav-item' onClick={onClickLogout}>Logout</li>
                </nav>
            }
            {role === 'doctor' && 
                <nav className='nav-items'>
                    <li className='nav-item' onClick={() =>{navigate('/welcome')}}>Home</li>
                    <li className='nav-item' onClick={() =>{navigate('/dashboard')}}>DashBoard</li>
                    <li className='nav-item' onClick = {() =>{navigate('/manage-appointments')}}>Manage Appointments</li>
                    <li className='nav-item' onClick= {() =>{navigate('/my-profile')}}>Profile</li>
                    <li className='nav-item' onClick={onClickLogout}>Logout</li>
                </nav>
            }
            {role === 'patient' && 
                <nav className='nav-items'>
                    <li className='nav-item' onClick={() =>{navigate('/welcome')}}>Home</li>
                    <li className='nav-item' onClick={()=>{navigate('/book-appointments')}}>Book Appointments</li>
                    <li className='nav-item' onClick={()=>{navigate('/my-appointments/${patientId}')}}>My Appointments</li>
                    {/* <li className='nav-item' onClick={()=>{navigate('/about')}}>About</li> */}
                    <li className='nav-item' onClick={onClickLogout}>Logout</li>
                </nav>
            }
            {showModal && <DoctorRegistrationModal closeModal={closeModal}  /> }
        </div>
    )
}

export default Header 