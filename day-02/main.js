import express from "express";
import { userRouter } from "./routes/user.route.js";
import 'dotenv/config'
import { authRoutes } from "./routes/auth.routes.js";
import { connectDB } from "./Model/config/db.js";
import { productRouter } from "./routes/product.route.js";
//hold express on variable
const app= express()
const PORT=process.env.PORT ?? 5000;
//Some important middleware
app.use(express.json())// object file lai json ma convert garxa
// {
//     "name":"sulochana";
//     "age":33;

// }
app.use(express.urlencoded({ extended:true}));
//url-> http://localhost:300?na,e="sulochana"& age="22"
{
    name:"sulochana";
    age:"19";
}
//checkpount
//health ROutes
app.use('/user',userRouter);
app.use('/auth',authRoutes);
connectDB()

// app.get('/',(req,res)=>{
//     res.send("hello world");
// });
app.use('/user',userRouter);
app.use("/auth",authRoutes);
app.use("/product",productRouter);
app.listen(PORT,()=>{
    console.log(`server is running at ${PORT}`);
});