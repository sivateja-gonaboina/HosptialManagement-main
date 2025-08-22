import React, { useState } from "react";
import {Link} from "react-router-dom"
// import {v4 as uuidv4} from 'uuid' ;

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    password: "",
    role: "patient", 
    phoneNo: "",
  });

  const [step , setStep] = useState(1) ;

  const [message, setMessage] = useState("");

  const [mail , setmail] = useState("") ;

  const [otp, setOtp] = useState('');

  const [verified, setVerify] = useState(false) ;

  // const id = uuidv4() ;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmitOtpVerify = async(e) =>{
    e.preventDefault();
    console.log(otp)
    const options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: mail, otp }),
      }
    try {
      const response = await fetch('http://localhost:3000/verifyotp',options )
      if (response.ok) {
        setMessage("OTP verified Sucessfully"); 
        setVerify(true)
        setStep(3);
        
      } else {
        setMessage('Invalid OTP. Please try again.');
      }
    } catch (error) {
      setMessage('Verification failed. Try again.');
    }
  }

  const onSubmitEmail = async (e) =>{
    e.preventDefault();
    console.log(mail)
    const data = {
      email : mail
    }
    const options = {
      method : "POST", 
      headers : {
        "Content-Type" : "application/json" , 
      },
      body : JSON.stringify(data)
    }
    const result = await fetch("http://localhost:3000/sendotp" , options) 
    if(result.ok){
      setMessage("Successfullt sent OTP to entered Mail") 
      setStep(2)
    }
    else{
      setMessage("Something went wrong. Try Again.") 
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      
      const submissionData = { ...formData, email: mail};
      console.log(submissionData);
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      };
      console.log("hii")
      const result = await fetch("http://localhost:3000/register", options);
      if (result.ok) {
        setMessage("Successfully Registered!");
        setFormData({
          name: "",
          password: "",
          role: "patient", 
          phoneNo: "",
        })
      } else {
        setMessage("Registration failed. Try again.");
      }
    } catch (error) {
      setMessage("Something went wrong, Try Again...");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600">
      <div className="w-full max-w-md p-8 bg-white shadow-xl rounded-2xl transform transition-all duration-500 hover:scale-105">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Create an Account</h2>
        {message && <p className="text-center text-green-600 font-semibold">{message}</p>}
        {
          step == 1 && 
          <form onSubmit={onSubmitEmail}>
            <h1>OTP Verification</h1>
            <label>Email</label>
            <input type = 'email' placeholder="Enter the email" value = {mail} onChange={(e)=>setmail(e.target.value)} required />
            <button type = "submit">Send OTP</button>
          </form>
        }
        {
          step == 2 &&
          <form onSubmit={onSubmitOtpVerify}>
            <input type="text" placeholder="Enter the OTP" value = {otp} onChange={(e)=>setOtp(e.target.value)} required />
            <button type = "submit" >Verify OTP</button>
          </form>
          
          
        }
        {
        step == 3 
          && 
          <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 font-medium">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium">Email</label>
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={mail}
              disabled = {verified}
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium">Password</label>
            <input
              type="password"
              name="password"
              placeholder="********"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium">Phone Number</label>
            <input
              type="text"
              name="phoneNo"
              placeholder="+91 9876543210"
              value={formData.phoneNo}
              onChange={handleChange}
              required
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="patient">Patient</option>
              <option value="admin">Doctor</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-blue-600 text-white p-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Register
          </button>
          </form>
        }
          <Link to = "/login">Already Regsitered?Login.</Link>
        
      </div>
    </div>
  );
};

export default Registration;
