
import  bcrypt  from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Auth } from '../Model/auth.schema.js';

export const authController = {
    register: async(req,res)=>{
        try{ 
            const{name, email, password} = req.body;
            const checkUser = await Auth.findOne({email});
            if (checkUser) {
                res.status(400).json ({
                    message:" User already registered",
                });
                
            }else {
                const hashedPassword = await bcrypt.hash(password,15);
                const createUser = await Auth.create({
                    name,
                    email,
                    password:hashedPassword,
                });
                res.status(201).json({
                    message: "User has been successfully registered.",
                    data: createUser,
                });
            }

        } catch (error){
            res.status(500).json({
                message: "Internal Server Error",
                error: error,
            });
        }
    },
  login: async (req,res) => {
        try {
        const { email, password } = req.body;

            const existingUser = await Auth.findOne({email})

            if(existingUser) {
                
                const checkPassword = await bcyrpt.compare(
                    password,
                    existingUser.password,
                );
                if (checkPassword) {
                    const payload = {
                        email: existingUser.email,
                    }
                const token = await jwt.sign(payload,process.env.jwtSecretKey,{
                    expiresIn: "1d",
                });

                res.cookies("authToken", token);
                    res.status(200).json ({
                        message : "User logged in",
                    });

                } else {
                    res.status(400).json({
                        message:"Password is incorrect | Try Again!!!"
                    })
                }
            } else{
                res.status(400).json({
                    message:"User not Found | Please register First"
                });
            }
        } catch (error) {
            res.status(500).json ({
                message: 'Internal Server Error',
                error : error.message,
            });
        }
    }
};



