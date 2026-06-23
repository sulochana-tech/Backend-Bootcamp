import { Product } from "../Model/product.schema.js";

export const createProduct=async(req,res)=>{
    const{sn, productName,productPrice}=req.body;
    try{
        const product1= await Product.create({
            sn,
            productName,
            productPrice
        })
        res.status(201).json({message:"Product created successfully.",data:product1})

    }
    catch(error){
        console.log(error);
        res.status(500).json({message:"Failed to create product."})
    
    }

}
export const getProduct=async(req,res)=>{
try{
const products =await Product.find();
res.status(200).json({message:"products retrieved sucessfully",data:products})
}
catch(error){
    console.log(error);
    res.status(300).json({message:"Failed to get product"});
}
}
export const updateProduct=async(req,res)=>{
    const{apple}=req.params;
    const data= req.body;
   
try{
 const updateProduct= await Product.findByIdAndUpdate(apple,data,{
    new:true,
    runValidators:true
 })
 if(!updateProduct ){
    res.status(404).json({message:"failed to find the product."})
 }
 res.status(200).json({message:"Product updated successfully.",updateProduct})
}
catch(error){
    console.log(error);
    res.status(500).json({message:"Failed to update product"})
}
}
export const deleteProduct= async(req,res)=>{
    const {id}=req.params;
    try{
        const deleteProduct= await Product.findByIdAndDelete(id);
        if(!deleteProduct){
            res.status(404).json({message:"Product not found."})
        }
        res.status(200).json({message:"Product deleted successfully."})

    }
    catch(error){
        console.log(error);
        res.status(500).json({message:"Failed to delete product."});
    }

}