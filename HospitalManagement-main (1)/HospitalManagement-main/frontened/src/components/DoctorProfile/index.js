import React, { useEffect, useState } from "react";
import Header from "../Header";
import cookie from 'js-cookie'
import { jwtDecode } from "jwt-decode";
import "./index.css";

const DoctorProfile = () => {
  const [doctor, setDoctor] = useState(null);
  const token = cookie.get("jwtToken") ;

  const decodedtoken = jwtDecode(token)
  const id =  decodedtoken.id ;
  console.log(id)

  useEffect(()=>{
    const fetchDoctorDetails = async () => {
         const response = await fetch(`http://localhost:3000/profile-details/${id}`);
         if(response.ok){
            const data = await response.json() ;
            console.log(data)
            setDoctor(data)
         }
         else{
            console.log("Something went wrong.Try Again...")
         }
    }
    fetchDoctorDetails() ;
  }, [])

  if (!doctor) {
    return (
      <div>
        <Header />
        <p className="loading">Loading profile...</p>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="profile-card">
        <img
          src={doctor.imageUrl || "/default-doctor.png"}
          alt="Doctor"
          className="profile-image"
        />
        <div className="profile-details">
          <h2>Dr. {doctor.name}</h2>
          <p><strong>Id:</strong> {doctor.doctorId}</p>
          <p><strong>Email:</strong> {doctor.email}</p>
          <p><strong>Specialization:</strong> {doctor.specialization}</p>
          <p><strong>Experience:</strong> {doctor.experience} years</p>
          <p><strong>Phone:</strong> {doctor.phoneNo}</p>
          <p><strong>Bio:</strong> {doctor.bio}</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
