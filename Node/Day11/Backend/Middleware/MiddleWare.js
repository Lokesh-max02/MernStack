import jwt from 'jsonwebtoken'

const MiddleWare=(req,res,next)=>{
    try {
        console.log(req);
        
        const authHeader=req.headers.authorization
        if(!authHeader||!authHeader.startsWith("Bearer")){
            res.status(401).json({msg:"Access Denied. Token Missing.."})
            return
        }
        const token=authHeader.split(" ")[1]
        const decoded=jwt.verify(token,process.env.JWT_Token)
        req.user=decoded
        next()
    } catch (error) {
        res.status(401).json({msg:"Invalid User..."})
    }
}
export default MiddleWare