const express = require("express")
const sqlite3 = require('sqlite3')
const {open} = require('sqlite')
const path = require('path')
const dbPath = path.join(__dirname, "hospital.db")
const cors = require('cors')
const app = express() 
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const nodemailer = require("nodemailer") 
const {v4 : uuidv4} = require('uuid') ;
const exp = require("constants")
let db = null 
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:3001', 
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

const crypto = require("crypto") 
const { link, stat } = require("fs")

const generateOTP = () =>{
  return crypto.randomInt(100000, 999999).toString() ;
};


const initializeServer = async () =>{
    try{
        db = await open({
            filename : dbPath ,
            driver : sqlite3.Database 
        })
        app.listen(3000, ()=>{
            console.log("server is running on port 3000....")
        })
    }
    catch(error){
        console.log("Something went wrong", error) 
    }
}

initializeServer() 

const transporter = nodemailer.createTransport({
    secure : true , 
    host : "smtp.gmail.com", 
    port : 465 ,
    auth : {
      user : "akhilkorivi1719@gmail.com", 
      pass : "bmcqpgecfxflxqvs"
    }
  })
  
  //send otp to user mail 
  app.post("/sendotp", async(request, response)=>{
    try{
        console.log("otp send api") 
        const {email} = request.body ;
        // console.log(request.body )
        console.log(email) 
        const otp = generateOTP() ;
        console.log(otp)
        const expirationTime = Date.now() + 5 * 60 * 1000;  

    await db.run(
      `INSERT INTO otps (email, otp, otp_expiration) VALUES (?, ?, ?) 
       ON CONFLICT(email) DO UPDATE SET otp = ?, otp_expiration = ?`,
      [email, otp, expirationTime, otp, expirationTime]
    );
        
        const mailOptions = {
          from : 'akhilkorivi1719@gmail.com' , 
          to : email , 
          subject : "OTP Verification" , 
          text : `Your otp is ${otp}`
        }

        await transporter.sendMail(mailOptions)

        response.status(200).json({ message: "OTP sent successfully!" });
  }
  catch(error){
    console.error("Error sending OTP:", error);
    response.status(500).json({ message: "Failed to send OTP. Try again." });
  }

  })


  //verify otp 
  app.post("/verifyotp", async(request, response)=>{
    const {email , otp} = request.body ;
    try{
      const user = await db.get(
        "select * from otps WHERE email = ? AND otp = ? AND otp_expiration > ?", [email, otp, Date.now()]
      ) ; 
      if (user !== undefined) {
      response.status(200).json({ message: "OTP verified successfully!" });
      } else {
        response.status(400).json({ message: "Invalid OTP or OTP expired." });
      }
    }
    catch (error) {
    console.error("Error verifying OTP:", error);
    response.status(500).json({ message: "Failed to verify OTP. Try again." });
  }
  })

//patient register
app.post('/register', async(request, response)=>{
    
    const {name, email,password, role, phoneNo} = request.body;
    const hashedPassoword = await bcrypt.hash(password, 10) ;
    const id = uuidv4() 
    console.log(id)
    console.log(hashedPassoword)
    try{
        const query = `insert into users (id, name, email, password,  role, phoneNo ) values(?, ? , ?, ? , ?, ?);`
        await db.run(query, [id, name, email, hashedPassoword, role, phoneNo] )
        response.status(200).json({message : "Successfully Registered"})
    }
    catch(error){
        console.log("Something went wrong, Try Again...")
        response.status(500).json({message : "Something went wrong, Try Again..."})
    }
})

//login
app.post('/login',async (req, res) => {
    console.log("login")
    const { email, password } = req.body;
  
    if (!email || !password ) {
      return res.status(400).json({ error: 'Invalid input' });
    }
    // console.log(password)
  
    const query = `SELECT * FROM users WHERE email = ?`;
    const user = await db.get(query , [email])
    console.log(user)
    if(user!=undefined){
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ error: 'Invalid email or password' });
      }
      const token = jwt.sign({ id: user.id, email: user.email,  role: user.role, username : user.name } , 'your_secret_key', { expiresIn: '1h' });
      console.log(token)
      res.status(200).json({ message: 'Login successful', token });
    }else{
      return res.status(400).json({ error: 'Invalid email or password' });
    }
   
  });
  
//doctors regsiter 
app.post("/doctors-register", async(request, response)=>{
    console.log("Entered Reistration")
    try{
        const {
            name, email, phone, specialization, experience,
            availableDays, availableTime, consultationFee, bio
        } = request.body;
        let id = uuidv4() 
        const sql1 = `
            INSERT INTO doctors 
            (id, name, email, phone, specialization, experience, available_days, available_time, consultation_fee, bio)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        console.log("N1")
        
        await db.run(sql1, [id, name, email, phone, specialization, experience, availableDays, availableTime, consultationFee, bio])
        console.log("N2")
        id = uuidv4() 
        const password = `${name}123`
        const hashedPassoword = await bcrypt.hash(password, 10) ;
        const role = "doctor" ;
        const sql2 = `insert into users (id, name, email, password,  role, phoneNo ) values(?, ? , ?, ? , ?, ?);`
        await db.run(sql2, [id, name, email, hashedPassoword, role, phone] )
        const token = jwt.sign({email : email}, 'reset-password', { expiresIn: '10m' })
        console.log(email)
        const Link = `http://localhost:3001/setpassword-link?token=${token}`
        console.log(Link)
        const mailOptions = {
        from : "akhilkorivi1719@gmail.com" ,
        to : email, 
        subject : 'To set the password', 
        text : `Password setting link is ${Link}`
        }

        await transporter.sendMail(mailOptions) ;
        response.status(200).json({message : "Successfully regsitered... and password setting link is send to the email.Check once.."});

    }catch(error){
        response.status(500).json({message : "Internal Error..try again"});
    }
})

//update password

app.post('/update-passoword', async(request, response)=>{
    console.log("update api")
    const {token, password} = request.body ;
    try{
      const decoded = jwt.verify(token, 'reset-password') ;
      const email = decoded.email ;
      // console.log(email)
      // console.log(password)
      if(email == undefined){
         response.status(500).send({message : "No Email exists."}) ;
      }
      const hashedPassword = await bcrypt.hash(password, 10) ;
      const query = 'update users set password = ? where email = ?' ;
      await db.run(query, [hashedPassword, email])
      response.status(200).send({message : "password Updated successfully"}) ;
  
    }catch(error){
      response.status(500).send({message : "Internal Error , Please try again."}) ;
    }
  })

  
//get all doctors details 

app.get("/get-doctors-details", async(request, response)=>{
  try{
    console.log("doctors detail")
    const query = 'select * from doctors'
    const data = await db.all(query) 
    response.status(200).json(data)
  }

  catch(error){
    console.log("Internal Error")
    response.status(500).json({message : "Internal Error"})
  }
})

app.get("/get-patient-details", async(request, response)=>{
    try{
    console.log("patient detail")
    const query = `select * from users where role = 'patient'`
    const data = await db.all(query) 
    response.status(200).json(data)
  }

  catch(error){
    console.log("Internal Error")
    response.status(500).json({message : "Internal Error"})
  }
})


app.post("/book-appointment", async(request, response)=>{
  try{
    const {doctor_id, patient_id, patient_name, date, time, notes, symptoms , status, email } = request.body 
    console.log(doctor_id, patient_id, patient_name, date, time, notes, symptoms , status, email)
    const id = uuidv4() ;
    const query = `INSERT INTO appointments (
                        id,
                        doctorId,
                        patientId,
                        patientName,
                        email,
                        symptoms,
                        notes,
                        date,
                        time,
                        status
                      ) VALUES (? , ? , ?, ?, ? , ? , ?, ?, ? , ? ) ;
    `
    await db.run(query, [id,doctor_id, patient_id, patient_name,email ,symptoms, notes, date, time , status ])
    console.log("Sucessfully inserted.")
    const mailOptions = {
        from : "akhilkorivi1719@gmail.com" ,
        to : email, 
        subject : 'Request Succesfull', 
        text : `Your Appointment Request is sucessfully sent to the Doctor . you will recive confirmation massage to the email. Your Appointment Id is ${id} ThankYou.`
        }
        await transporter.sendMail(mailOptions) ;
        console.log("sucessfully send to mail")
    response.status(200).json({message : "Your appointment request is send to the doctor and you will recive confirmation massage to the email. Thank You! "})
  }
  catch(error){
    response.status(500).json("Internal Error")
    console.log(error)
  }
})


//get my appointments 

app.get('/my-appointments/:patient_id', async(request, response)=>{
  try{
    const {patient_id} = request.params
    console.log(patient_id)
    const query = `select appointments.id,appointments.date, appointments.time, appointments.status, 
    appointments.symptoms, appointments.notes, doctors.name as doctorName, doctors.specialization  
    from appointments JOIN doctors ON appointments.doctorId = doctors.id  where appointments.patientId = ?` 
    const data = await db.all(query, [patient_id])
    console.log(data)
    response.status(200).json(data) ;
  }catch(error){
    console.log(error)
    response.status(500).json({message : error})
  }
})

//get doctor appointments details 

app.get('/doctor/appointments/:doctorId', async(request, response)=>{
  console.log("hello")
  try{
    const {doctorId} = request.params ;
    const query1 = 'select doctors.id from doctors JOIN users ON doctors.email = users.email where users.id = ? ' 
    const row = await db.get(query1, [doctorId]) ;
    console.log(doctorId)
    console.log(row)
    const query2 = 'select * from appointments where doctorId = ?' ;
    const result = await db.all(query2, [row.id]) ;
    console.log(result) ;
    response.status(200).json(result) ;
  }
  catch(error){
    response.status(500).json({message : "Internal Error..Try Again"}) ;
  }
})

//manageappointmnets of doctor 

app.patch('/doctor/manageappointment/:id', async(request, response)=>{
  console.log("entered to manage") 
  try{
    const {id} = request.params 
    console.log(id)
    const {status , email} = request.body 
    let mssg ;
    if(status == 'approved'){
      mssg = "You're all set! The doctor approved your appointment."
    }
    else if(status == 'rescheduled'){
      mssg = "The appointment has been rescheduled. Please check the new time."
    }else{
      mssg = "The appointment was cancelled. You can book a new one anytime."
    }
    const query1 = 'update appointments SET status = ? where id = ? ' ;
    await db.run(query1, [status, id])
    response.status(200).json({message : "status updated"}) 
    console.log(email)
    const mailOptions = {
      from : "akhilkorivi1719@gmail.com", 
      to : email, 
      subject : `Appointment[${id}] Status update`, 
      text : `${mssg} Thank You!`
    }
    await transporter.sendMail(mailOptions)
    console.log("Send the mail")
  }catch(error){
    console.error("DB Update Error:", error);
    response.status(500).json({ message: "Internal Server Error" });
  }
})

// app.get("/get-appointment-details/:id", async(request, response)=>{
//   const {id} = request.params ;
//   const {status} = request.body ;
//   let query ;
//   if(status == 'completed'){
//     query = `select * from appointments where date < now() and status = 'approved`
//   }
//   else if(status == 'upcoming'){
//     query 
//   }
//    const result = db.run(query)
// })

app.get("/profile-details/:id", async(request, response) =>{
  try{
    const {id} = request.params
    console.log(id)
    const query = 'select users.name, users.email, users.phoneNo, doctors.id as doctorId ,doctors.specialization, doctors.experience,  doctors.bio  from users JOIN doctors ON users.email = doctors.email where users.id = ?' ;
    const result = await db.get(query,[id]) ;
    console.log(result)
    response.status(200).json(result)
  }
  catch(error){
    response.status(500).json({message : "Internal Error", error})
  }
})

app.get("/admin/doctor/:doctorId/details", async (req, res) => {
  try {
    const { doctorId } = req.params;

    // 1. Get list of appointments for the doctor
    const appointmentsQuery = `
      SELECT patientName, status, date  , symptoms, email
      FROM appointments 
      WHERE doctorId = ?;
    `;
    const appointments = await db.all(appointmentsQuery, [doctorId]);
    // console.log(appointments)
    // 2. Get total unique patients
    const countQuery = `
      SELECT COUNT(DISTINCT patientId) AS total_patients 
      FROM appointments 
      WHERE doctorId = ?;
    `;
    const { total_patients} = await db.get(countQuery, [doctorId]);

    res.status(200).json({ total_patients, appointments });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
});


app.get("/get-all-appointments", async(request, response)=>{
  console.log("Hello ")
  const { doctor, date } = request.query;
  console.log("doctor: ", doctor)
  console.log("date: ", date) 
  let query = `
    SELECT a.id, a.patientName, d.name as doctorName, a.date, a.status 
    FROM appointments a
    JOIN doctors d ON a.doctorId = d.id
    WHERE 1 = 1
  `;
  const params = [];

  if (doctor) {
    query += " AND d.name LIKE ?";
    params.push(`%${doctor}%`);
  }

  if (date) {
    query += " AND DATE(a.date) = ?";
    params.push(date);
  }

  query += " ORDER BY a.date DESC";
  console.log(params)
  console.log(query)
  try {
    const rows = await db.all(query, params);
    console.log(rows)
    response.json(rows);
  } catch (err) {
    response.status(500).json({ error: "Failed to fetch appointments" });
  }
})
