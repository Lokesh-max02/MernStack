
import authModels from "../models/Models.js";

export const addDatas=async(req,res)=>{
try {
    const {name,email,address,phone,college,degree,stream,skill,certi_company,certi_name,certi_startDate,certi_endDate}=req.body
    const profile=req.file?req.file.filename:null;
    const datas=await authModels.create({name,email,address,phone,college,degree,stream,skill,certi_company,certi_name,certi_startDate,certi_endDate,profile})
    res.status(201).json({msg:"successfully created",data:datas})
    console.log(profile);
    
} catch (error) {
    console.log(error);
    res.status(400).json({msg:"error occured..."})
    
}
}
