import express from 'express'
import dotenv, { config } from 'dotenv'
import cors from 'cors'
import routes from './routes/authRoutes.js'
import DB from './config/DB.js'

const app=express()
dotenv.config()
app.use(cors())
app.use(express.json())
app.use("/api/auth",routes)
const PORT=process.env.PORT||3000
DB()
app.listen(PORT,()=>{
    console.log(`server is connected successfully  http://localhost:${PORT}`);
    
})