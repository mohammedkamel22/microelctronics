require ("dotenv").config();

const express=require("express");
const app=express();

const mongoose=require("mongoose");

app.use(express.json());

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


app.listen(port,()=>{
    console.log( `server${port}`)
})
