import express from "express"
import { getUsers} from "../controllers/usercontroller.js"
import { logmiddleware} from "./logmiddleware.js";
export const userRouter= express.Router();
userRouter.get('/',logmiddleware,getUSers);

export const logmiddleware