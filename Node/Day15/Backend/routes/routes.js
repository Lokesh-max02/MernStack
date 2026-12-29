import express from 'express'
import { addDetails, deleteDatas, updateDetails } from '../controllers/controllers.js'
import resumes from '../Middleware/middleWare.js'

const routes=express.Router()
//http://localhost:5000/api/auth/add
//http://localhost:5000/api/auth/update/id

routes.post("/add",resumes.single("resume"),addDetails)
routes.put("/update/:id",resumes.single("resume"),updateDetails)
routes.delete("/delete/:id",deleteDatas)
export default routes