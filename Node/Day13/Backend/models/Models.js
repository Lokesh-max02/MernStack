import mongoose from "mongoose";
  const authSchemas=new mongoose.Schema({
    name:String,
    email:String,
    address:String,
    phone:Number,
    college:String,
    degree:String,
    stream:String,
    skill:[String],
     certi_company:String,
    certi_title:String,
    certi_startDate:Date,
    certi_endDate:Date,
    profile:String
  },{
    timestamps:true
  })

  const authModels=mongoose.model("Forms", authSchemas)
  export default authModels