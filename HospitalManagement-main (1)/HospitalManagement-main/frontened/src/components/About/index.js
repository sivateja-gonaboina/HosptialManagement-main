import Header from '../Header'

import './index.css' 

const About = () =>{
    return(
        <div className="appointment-container">
            <Header/>
            <section class="hero-section">
                <div class="container">
                    <h1 class="display-4 fw-bold">Why Choose SmileScheduler?</h1>
                    <p class="lead">We redefine dental care with technology and trust.</p>
                    <a href="#" class="btn btn-primary btn-lg mt-3">Book Appointment</a>
                </div>
            </section>

            <section class="container py-5" data-aos="fade-up">
                <h2 class="text-center section-title">Why Choose Us?</h2>
                <div class="d-flex flex-wrap justify-content-center">
                    <div class="benefit-item text-center col-md-3">
                        <i class="fas fa-calendar-check fa-3x text-primary mb-3"></i>
                        <h4>Online Booking</h4>
                        <p>Schedule appointments easily.</p>
                    </div>
                    <div class="benefit-item text-center col-md-3">
                        <i class="fas fa-lock fa-3x text-primary mb-3"></i>
                        <h4>Secure Data</h4>
                        <p>Your information is encrypted.</p>
                    </div>
                    <div class="benefit-item text-center col-md-3">
                        <i class="fas fa-user-md fa-3x text-primary mb-3"></i>
                        <h4>Expert Dentists</h4>
                        <p>Certified professionals.</p>
                    </div>
                    <div class="benefit-item text-center col-md-3">
                        <i class="fas fa-dollar-sign fa-3x text-primary mb-3"></i>
                        <h4>Affordable Plans</h4>
                        <p>Multiple payment options.</p>
                    </div>
                </div>
            </section>

            <section class="container py-5 bg-light" data-aos="fade-up">
                <h2 class="text-center section-title">Meet Our Team</h2>
                <div class="d-flex flex-wrap justify-content-center">
                    <div class="team-member text-center col-md-5">
                        <img src="pics/maledoct.jpg" alt="Dr. John Doe"/>
                        <h4>Dr. Dave kumar</h4>
                        <p>Senior Dentist - 15+ years experience in cosmetic dentistry.</p>
                    </div>
                    <div class="team-member text-center col-md-5">
                        <img src="pics/femaledoct. Woman hospital worker looking at camera and smiling, studio, blue background" alt="Dr. Jane Smith"/>
                        <h4>Dr. Anjali</h4>
                        <p>Pediatric Specialist - Gentle care for children.</p>
                    </div>
                </div>
            </section>

            <section class="container py-5" data-aos="fade-up">
                <h2 class="text-center section-title">Why Trust Us?</h2>
                <div class="d-flex flex-wrap justify-content-center">
                    <div class="trust-item text-center col-md-4">
                        <i class="fas fa-certificate fa-3x text-success mb-3"></i>
                        <h4>Certified</h4>
                        <p>By National Dental Association</p>
                    </div>
                    <div class="trust-item text-center col-md-4">
                        <i class="fas fa-shield-alt fa-3x text-success mb-3"></i>
                        <h4>Secure</h4>
                        <p>HIPAA-Compliant Data Storage</p>
                    </div>
                    <div class="trust-item text-center col-md-4">
                        <i class="fas fa-users fa-3x text-success mb-3"></i>
                        <h4>Trusted</h4>
                        <p>By 10,000+ Patients</p>
                    </div>
                </div>
            </section>

            <section class="container py-5 bg-light" data-aos="fade-up">
                <h2 class="text-center section-title">Frequently Asked Questions</h2>
                <div class="accordion" id="faqAccordion">
                    <div class="accordion-item">
                        <h2 class="accordion-header">
                            <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                                How do I book an appointment?
                            </button>
                        </h2>
                        <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                            <div class="accordion-body">
                                Click on 'Book Now' and choose an available time slot.
                            </div>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <h2 class="accordion-header">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                                What payment methods do you accept?
                            </button>
                        </h2>
                        <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                            <div class="accordion-body">
                                We accept Credit/Debit Cards, PayPal, and most insurance plans.
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="container py-5" data-aos="fade-up">
                <h2 class="text-center section-title">Contact Us</h2>
                <div class="contact-form">
                    <form id="contactForm">
                        <div class="mb-3">
                            <input type="text" class="form-control" placeholder="Your Name" required/>
                        </div>
                        <div class="mb-3">
                            <input type="email" class="form-control" placeholder="Your Email" required/>
                        </div>
                        <div class="mb-3">
                            <textarea class="form-control" placeholder="Your Message" rows="4" required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary w-100">Send Message</button>
                    </form>
                </div>
            </section>

            <footer class="bg-light text-center py-4">
                <p class="mb-0">© 2025 SmileScheduler. All rights reserved.</p>
            </footer>

        </div>
    )
}


export default About