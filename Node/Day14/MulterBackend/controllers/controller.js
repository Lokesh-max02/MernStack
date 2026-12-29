import Models from "../models/Models.js";

export const addProfile=async(req,res)=>{
    try {
       const{name,email,phone}=req.body
       const image=req.file.filename
       const details=await Models.create({name,email,phone,image})
      res.status(201).json({msg:"Added successfully... ",data:details})
        
    } catch (error) {
        console.log(error);
        
    }
}