import multer from "multer";
import path from 'path'
import fs from 'fs'

const paths=path.resolve("resumes")

if(!fs.existsSync(paths)){
    fs.mkdirSync(paths,{recursive:true})
}
const storage=multer.diskStorage({
 destination:(req,file,cb)=>{
    cb(null,paths)
 },filename:(req,file,cb)=>{
    const names=Date.now()+path.extname(file.originalname)
    cb(null,names)
 }
})

const fileType=(req,file,cb)=>{
    if(
        file.mimetype==="application/pdf"||
        file.mimetype==="image/png"||
        file.mimetype==="image/jpeg"
    ){
    cb(null,true)
    }else{
         cb(new Error("Only JPG and PNG images allowed"), false);
    }
}

const resumes=multer({
    storage:storage,
    fileFilter:fileType,
    limits:{
        fileSize:2*1024*1024
    }
})
export default resumes