import './index.css'

import {jwtDecode} from 'jwt-decode'
import Cookies from 'js-cookie'
import Header from '../Header'
const WelcomePage = () => {

    const token = Cookies.get("jwtToken")
    const decodedtoken = jwtDecode(token)
    const role = decodedtoken.role 
    console.log(decodedtoken.username)
    console.log(decodedtoken.email)
    console.log(decodedtoken.id)

    // return(
    //     <div className="appointment-container">
    //         <Header/>
    //         {role == 'patient' && <h2>I am Patient</h2>}
    //         {role == 'admin' && <h2>I am Admin</h2>}
    //         <h1>WelcomePage</h1>
    //     </div>
    // )
return (
    <div>
        <Header />
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to MediCare Hospital</h1>
        <p>Compassionate Care, Advanced Medicine, Close to Home</p>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Our Hospital</h2>
  <p>
    Welcome to Lifeline Multispecialty Hospital – a trusted name in healthcare committed to providing comprehensive, compassionate, and cutting-edge medical services. With a legacy of excellence spanning over a decade, we have been at the forefront of delivering patient-centric care backed by advanced technology and skilled professionals.
  </p>
  <p>
    Our facility is equipped with state-of-the-art infrastructure, a 24/7 emergency unit, and specialty departments ranging from cardiology and neurology to pediatrics and orthopedics. Every department is supported by expert doctors, trained nurses, and a dedicated support staff to ensure your recovery journey is seamless.
  </p>
  <p>
    At Lifeline, we believe in holistic healing—where quality care meets empathy. Our mission is not just to treat diseases but to promote wellness, empower health awareness, and ensure every patient leaves our hospital with confidence and hope.
  </p>
      </section>

      {/* Services Section */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="service-grid">
          {[
            ["Cardiology", "Advanced heart care and surgery"],
            ["Neurology", "Comprehensive brain & nerve treatment"],
            ["Orthopedics", "Bone, joint & trauma solutions"],
            ["Pediatrics", "Child healthcare by specialists"],
            ["Gynecology", "Women's health & maternity"],
            ["Surgery", "Minimal-invasive surgical care"]
          ].map(([title, desc]) => (
            <div key={title} className="card">
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Doctors Section */}
      <section className="doctors">
        <h2>Meet Our Doctors</h2>
        <div className="doctor-grid">
          {[
            ["Dr. Korivi Akhil", "Cardiologist"],
            ["Dr.  Jaswanth", "Neurologist"],
            ["Dr. Janapati Naveen", "Pediatrician"]
          ].map(([name, spec], i) => (
            <div key={i} className="doc-card">
              <img src={`https://source.unsplash.com/100x100/?doctor,${i}`} alt={name} />
              <p><strong>{name}</strong><br />{spec}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <p>📍 MediCare Hospital, RTC Bustand Kurnool Road, Ongole, Andhra Pradesh</p>
        <p>📞 +91 98765 43210</p>
        <p>📧 anps@medicare.com</p>
      </section>
    </div>
  );
}

export default WelcomePage
