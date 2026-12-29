import mongoose from "mongoose";
 const authSchemas=new mongoose.Schema({
    name:String,
    email:String,
    phone:Number,
    age:Number,
    address:String,
    collegeName:String,
    degree:String,
    specification:String,
    skills:[String],
    certi_Name:String,
    certi_role:String,
    certi_start:Date,
    certi_end:Date,
    resume:String
 },{
    timestamps:true
 })

 const Models=mongoose.model("resume",authSchemas)
 export default Models