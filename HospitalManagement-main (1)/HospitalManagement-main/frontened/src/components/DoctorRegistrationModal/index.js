import React, { useState } from 'react';
import './index.css'

const AddDoctorModal = (props) => {
    const [doctorData, setDoctorData] = useState({
        name: '',
        email: '',
        phone: '',
        specialization: '',
        experience: '',
        availableDays: '',
        availableTime: '',
        consultationFee: '',
        bio: '',
    });
    const { closeModal } = props
 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setDoctorData({ ...doctorData, [name]: value });
    };

    const handleFileChange = (e) => {
        setDoctorData({ ...doctorData, profilePic: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(doctorData);  // Send data to backend
        const options = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(doctorData),
        }
        const result = await fetch("http://localhost:3000/doctors-register", options)
        if(result.ok){
            alert("Regsitration Succcessfull...")
            closeModal();
        }
    };

    const onClickCloseModal = () =>{
        console.log("hi")
        if (closeModal) {
            closeModal();
        } else {
            console.error("closeModal function is not passed!");
        }
    }

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2 className="modal-title">Register Doctor</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
                    <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
                    <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} required />
                    <input type="text" name="specialization" placeholder="Specialization (e.g. Cardiologist)" onChange={handleChange} required />
                    <input type="number" name="experience" placeholder="Experience (in years)" onChange={handleChange} required />
                    <input type="text" name="availableDays" placeholder="Available Days (e.g. Mon-Fri)" onChange={handleChange} required />
                    <input type="text" name="availableTime" placeholder="Available Time (e.g. 10 AM - 4 PM)" onChange={handleChange} required />                    <input type="number" name="consultationFee" placeholder="Consultation Fee (in ₹)" onChange={handleChange} required />
                    <textarea name="bio" placeholder="Doctor's Bio" onChange={handleChange} rows="3"></textarea>
                    <button type="submit">Register Doctor</button>
                    <button type="button" className="close-btn" onClick={onClickCloseModal}>Close</button>
                </form>
            </div>
        </div>
    );
};

export default AddDoctorModal;
