export const createProduct=async(req,res)=>{
    const{sn, productName,productPrice}=req.body;
    try{
        const product1= await productName.create({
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
export const getPRoduct=async(req,res)=>{
try{

}
catch(error){
    console.log(error);
    res.status(300).json({message:"Failed to get product"});
}
}
export const updateProduct=async(req,res)=>{
    const{sn}=req.params;
    const data= req.body;
   
try{
 const updateProduct= await Product.findByIdAndUpdate(sn,data,{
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

}