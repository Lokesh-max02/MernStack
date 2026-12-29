import express from 'express'
import { addProfile } from '../controllers/controller.js'
import upload from '../Middleware/Multer.js'

const route=express.Router()
//http://localhost:5000/api/auth/addProfile
route.post("/addProfile",upload.single("image"),addProfile)
export default route