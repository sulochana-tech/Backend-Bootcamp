import mongoose from "mongoose";
const productSchema= mongoose.Schema({
    sn:{
        type:String,
        required:true,
    },
        productName:{
            type:String,
            required: true,

        },
        productPrice:{
            type:Number,

        }
    

})
export const Product=mongoose.model('Product',productSchema);
