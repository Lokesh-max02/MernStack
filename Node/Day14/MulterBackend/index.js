import express from 'express'
import cors from "cors"
import dotenv from 'dotenv'
import authRoutes from '../MulterBackend/routes/authRoutes.js'
import DB from './config/DB.js'
const app=express()
dotenv.config()
app.use(cors())
app.use(express.json())
app.use("/api/auth",authRoutes)
const PORT=process.env.PORT||3000
DB()
app.listen(PORT,()=>{
    console.log(`server connected successfully...  http://localhost:${PORT}`);
    
})