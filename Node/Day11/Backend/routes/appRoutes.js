import express from 'express'
import { getDatas, insertDatas } from '../controllers/controllers.js'
import MiddleWare from '../Middleware/MiddleWare.js'

const routes=express.Router()
//http://localhost:5000/api/auth/insert
//http://localhost:5000/api/auth/getDatas
routes.post("/insert",insertDatas)
routes.post("/get",getDatas)
routes.get("/profile",MiddleWare,(req,res)=>{
    res.status(200).json({msg:"welcome...",user:req.user})
})
export default routes