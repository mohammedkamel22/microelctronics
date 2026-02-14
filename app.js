require ("dotenv").config();

const express=require("express");
const app=express();

const mongoose=require("mongoose");

app.use(express.json());
const  bcrypt =require("bcrypt")

const port =process.env.PORT||4000

async function dbconnect() {
    try{
await mongoose.connect(process.env.mon);
console.log("db connected")

    }
 catch(error){
console.log(error)

 }

}


dbconnect();


const User = require("./models/User");

app.post("/register",async(req,res)=>{

    try{
   const {username,email,password,role}=req.body;

   if(!username||!email||!password)
   return res.status(400).json({msg:"missing data"})

   const existUser = await User.findOne({email});
   if(existUser)return res.status(400).json({msg:"wrong data"})

   const hashPassword = await bcrypt.hash(password,10);


   const user =await User.create({
       username,
       email,
       password:hashPassword,
       role
   });

   res.status(201).json({
     msg:"done created User",
     data:user,
   });

    }

    catch(error){

        console.log(error);
    }



});

app.post ("/login", async(req,res)=>{

try{
 
const {email,password}=req.body;

if (!email||!password)
return res.status(400).json({msg:"missing data"});

const user = await User.findOne({email});
   if(!user)return res.status(404).json({msg:"your accont not found"});


   const matchPassword = await bcrypt.compare(password,user.password);
   if(!matchPassword)return res.status(400).json({msg:"invalid password"});

}

  catch(error){

        console.log(error);
    }



})





app.listen(port,()=>{
    console.log( `server${port}`)
})
