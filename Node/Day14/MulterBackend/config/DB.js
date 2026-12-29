import mongoose from "mongoose";

const DB=async()=>{
try {
    const connections=await mongoose.connect(process.env.MONGO_URL)
    console.log(`DB connected Successfully...  ${connections.connection.host}`);
    
} catch (error) {
    console.log(error);
    
}
}
export default DB