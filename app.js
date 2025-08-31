const express=require('express')
const dotenv=require('dotenv');
const cors=require('cors');
const cookieParser=require('cookie-parser')
const connectDb=require('./config');

const authRoutes=require('./routes/authRoutes')
const patientRoutes = require("./routes/patientRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const mappingRoutes = require("./routes/mappingRoutes");


const app=express();
dotenv.config();
connectDb();


app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cors({origin :"http://localhost:3000",credentials:true}));
app.use(cookieParser());


app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/mappings", mappingRoutes);

app.listen(5000,()=>{
    console.log("Server is connected on 5000")
})
