import mongoose from "mongoose";
const connectDB=async()=>{
    const res=await mongoose.connect(process.env.MONGO_URI)
    console.log(res)
    
}
export default connectDB;
