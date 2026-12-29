import mongoose from "mongoose";

const DB=async () => {
    try {
      const connected=await mongoose.connect(process.env.MONGO_URL) 
      console.log(`DB connected successfully...  ${connected.connection.host}`);
       
    } catch (error) {
        console.log(error);
        
    }
}
export default DB