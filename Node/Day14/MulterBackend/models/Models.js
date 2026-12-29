import mongoose from "mongoose";

const authSchemas =new mongoose.Schema({
    name:String,
    email:String,
    phone:String,
    image:String
},{
    timestamps:true
})


const Models=mongoose.model("multer",authSchemas)
export default Models