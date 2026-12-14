import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import 
dotenv.config(); 
const app=express();
const port=3000;
const userdata=[
    {
        id:101,
        name:"cm",
        emial:"cmrj88@gmail.com"
    },
    {

    }
];
const registerData=[

];
app.get("/",(req,res)=>{
    res.status(200).json({
        message:"welcome user",
    });
});
app.get("/user",(req,res)=>{
    try{
        res.status(200).json({message: "data recieved", userData})
        }
        catch(err){
            consol.error("error")
        }
});
app.post("/create", (req,res)=>{
    try{
        const { name, email}=req.body;
        const newUser={
            id: userData.length+1,
            name,email,
        }
        userData.push(newUser);
        res.status(201).json({message: "user created",  newUser});
    }
    catch(err){
        console.error("error");
    }
});
app.listen(port,()=>{
    console.log(`server is running on ${port}`);
});
app.get("/userByid/:id",(req,res)=>{
    const id=req.params.id;
    const user=userdata.find((u)=>u.id==id);
    if(!user)
    {
        res.status(400).json({message:"user not found"});
    }
    else
    {
        res.status(200).json({message:"user found", user});
    }
});