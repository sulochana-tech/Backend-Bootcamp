
import express from 'express'

export const authMiddleware= async (req,res,next)=>{
try{
    const cookiesToken= req.cookies.authToken;
    if(!cookiesToken){
        res.status(400).json({
            message:"User not loggedIn"
        });
    }else{
        const checkToken =await JsonWebTokenError.verify(
            cookiesToken,
            process.env.jwtSecretKey,
        );
        if(!checkToken){
            res.status(400).json({
                message:"Invalid token | please try again",
            });
        }else{
            console.log("auth middleware passed");
            next();
        }
    }
}catch(err){
    res.status(500).json({message:"Error occures",
        error:errro.message,
    });
}
}