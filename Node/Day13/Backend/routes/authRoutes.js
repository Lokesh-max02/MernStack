import express from 'express'
import { addDatas } from '../controllers/controllers.js'

const routes=express.Router()
routes.post("/add",addDatas)
//http://localhost:5000/api/auth/add
export default routes