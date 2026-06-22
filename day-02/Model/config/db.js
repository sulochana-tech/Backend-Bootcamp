import mongoose from "mongoose"
const dburl= process.env.MONGODB_URI;
export const connectDB= async()=>{
    try{
    await mongoose.connect(dburl)
    console.log("db connected successfully.")
    }
    catch(error){
        console.log("error",error)
    }
}
connectDB();