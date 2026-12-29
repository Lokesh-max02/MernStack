
import { json } from "stream/consumers";
import Models from "../models/Models.js";


export const addDetails=async (req,res) => {
    try {
        const{name,email,phone,age,address,collegeName,degree,specification,
            certi_Name,certi_role,certi_start,certi_end}=req.body
            const resume =  req.file.filename
            const skills=JSON.parse(req.body.skills||"[]")
            const details=await Models.create({name,email,phone,age,address,collegeName,degree,specification,
            skills,certi_Name,certi_role,certi_start,certi_end,resume})
            res.status(201).json({msg:"Application submited successfully...",data:details})
        
    } catch (error) {
        res.status(400).json({msg:"error..."})
        console.log(error);
        
    }
}


export const updateDetails=async (req,res) => {
    try{
     const{id}=req.params
     const updateDatas={...req.body,skills:JSON.parse(req.body.skills)}
     if(req.file){
        updateDatas.resume=req.file.filename
     }
     const finalDatas=await Models.findByIdAndUpdate(id,updateDatas,{new:true,runValidators:true})

     if(!finalDatas){
        res.status(404).json({msg:"user Not Found..."})
     }
     res.status(200).json({msg:"updated successfully..."})
    }catch(error){
        console.log(error);
        res.status(500).json({msg:"error..."})
        
    }
}

export const deleteDatas=async(req,res)=>{
    try {
        const{id}=req.params
        const deletes=await Models.findByIdAndDelete(id)
        if(!deletes){
            res.status(404).json({msg:"candiate Not Found..."})
        }
        res.status(200).json({msg:"Deleted successfully..."})
    } catch (error) {
         console.log(error);
        res.status(500).json({msg:"error..."})
    }
}