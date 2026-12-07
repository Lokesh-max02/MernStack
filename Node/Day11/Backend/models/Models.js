import mongoose from "mongoose";

const rootSchemas=new mongoose.Schema({
    name:String,
    email:String,
    password:String
},{
    timestamps:true
})
const authModels=mongoose.model("JWT",rootSchemas)
export default authModels