import mongoose from 'mongoose'
const authSchema = mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        
    },
    }
    
);
export const Auth = mongoose.model("Auth",authSchema);