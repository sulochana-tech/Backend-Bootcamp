import express from "express"
import { getUsers } from "../controllers/usercontroller.js";
 export const userRouter= express.Router();
userRouter.get('/',getUsers)