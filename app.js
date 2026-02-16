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
const Product = require("./models/product");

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

   res.status(200).json({
            msg:"login success"
        })
}
  catch(error){

        console.log(error);
    }
})




app.post("/add-product", async (req, res) => {
  try {

    const { userId, productname, price, n_stock } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    if (user.role !== "admin") {
      return res.status(403).json({ msg: "Not authorized" });
    }

    const product = await Product.create({
      productname,
      price,
      n_stock
    });

    res.status(200).json({ msg: "Product added successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server error" });
  }
});



app.post ("/find-product", async(req,res)=>{

try{
const {userId, productname, price, n_stock }=req.body;
const user = await User.findById(userId);
if (user.role=="user"){
const product =await Product.find({
      productname,
      price,
      n_stock
   });
   res.status(200).json({ msg:"product founded sucssfuly"})
}
}
  catch(error){
        console.log(error);
         res.status(500).json({ msg: "Server error" });
    }
})

app.get("/products",async(req,res)=>{
    try{
        
        const {name} = req.body
        const product = await Product.findOne({name})
        if(!product) return res.status(404).json({msg:"Product not found"})
        res.status(200).json({
            msg:"Product found",
            data:product
        })
    }catch(error){
        console.log("error creating product")
    }
})

app.get("/search",async(req,res)=>{
    try{
        const {name} = req.query
        const product = await Product.findOne({name})
        if(!product) return res.status(404).json({msg:"Product not found"})
        res.status(200).json({
            msg:"Product found",
            data:product
        })
    }catch(error){
        console.log("error creating product")
    }
})




app.listen(port,()=>{
    console.log( `server${port}`)
})
