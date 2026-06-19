import express from "express"
export const getUsers=(req,res)=>{
    res.json({message:"This returns all users"})
}
//get all uses
export const getUser
=(req,res)=>{
    console.log(req);
    res.status(200).json({message:"This returns all users"});
}
//create user
export const createUser=(req,res)=>
{
    const userData =req.body;
    res.json({message:"User created successfully ",data:userData});
}
//get parsms user
export const getParamsUser=(req,res)=>{
    const params=req.params;
    res.json({message:"the params is", params})
}