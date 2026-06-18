import express from "express";
import { userRouter } from "./routes/user.route.js";
//hold express on variable
const app= express()
const port=3000;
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
// app.get('/',(req,res)=>{
//     res.send("hello world");
// });
app.listen(port,()=>{
    console.log(`server is running at ${port}`);
});