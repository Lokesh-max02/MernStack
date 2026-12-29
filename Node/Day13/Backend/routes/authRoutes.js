import express from 'express'
import { addDatas } from '../controllers/controllers.js'
import upload from '../middleware/Multer.js'

const routes=express.Router()
routes.post("/add",addDatas)
routes.post("/register",upload.single("profile"),(req,res)=>{
    res.status(200).json({msg:"Image updated successfully..",image:req.file.filename})
    console.log(req.body);
    console.log(req.file);
    
    
})
//http://localhost:5000/api/auth/add
export default routes