import mongoose from "mongoose";

const DB=async () => {
    try {
        const connecteds=await mongoose.connect(process.env.MONGO_URL)
        console.log("DB connected Successfully");
        
    } catch (error) {
        console.log(error);
        
    }
    
}
export default DB