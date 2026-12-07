import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import authModels from '../models/Models.js'
import { data } from 'react-router-dom'
export const insertDatas=async (req,res) => {
    try {
        const{name,email,password}=req.body
        const hashed=await bcrypt.hash(password,10)
        const datas=await authModels.create({name,email,password:hashed})
        res.status(201).json({msg:"Register successfully..."})
    } catch (error) {
        console.log(error);
        res.status(400).json({msg:"error...."})
        
    }
    
}

       export const getDatas=async (req,res) => {
        try {
           const{email,password}=req.body
           const getDetails=await authModels.findOne({email})
           if (!getDetails) {
            return res.status(404).json({msg: "Email Not Found" });
        }
           const decoded=await bcrypt.compare(password, getDetails.password)
           const tokens=await jwt.sign({id:getDetails._id,name:getDetails.name},process.env.JWT_Token,{expiresIn:"3d"}) 
           if(!decoded){
            res.status(401).json({msg:"Password Incorrect"})
            return
           }
            res.status(200).json({msg:"Login Successfully...",tokens})
            
        } catch (error) {
            console.log(error);
            
        }
        
       }

