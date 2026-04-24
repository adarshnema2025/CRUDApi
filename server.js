const express=require("express");
const mongoose=require("mongoose");

require('dotenv').config();

const app=express();
//middleware
app.use(express.json());

//Routes
const userRoutes=require('./routes/userRoutes');
app.use('/api/users',userRoutes);
app.listen(5000,()=>{
    console.log("Server running on port 5000");
})

// connect DB
mongoose.connect(process.env.MONGO_URI).then(()=>console.log("MongoDB Connected")).catch(err=>console.log(err));
