import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import routes from './routes/appRoutes.js'
import DB from './config/DB.js'

const server=express()
dotenv.config()
server.use(cors())
server.use(express.json())
server.use("/api/auth",routes)
const PORT=process.env.PORT||3000
DB()
server.listen(PORT,()=>{
    console.log(`server connected successfully...  http://localhost:${PORT}`);
    
})