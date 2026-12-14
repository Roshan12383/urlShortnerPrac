import express, { Router } from "express"
import dotenv from "dotenv"
import { connectDB } from "./config/connectDb.js";
dotenv.config();
import cors from "cors"
import router from "./routes/urlRoute.js";


const app=express();
app.use(express.json());
app.use(cors({
   origin:process.env.FRONTEND_URL,
   credentials:true
}))

const port=process.env.PORT;
app.get("/",(req,res)=>{
    res.send("Hello world")
})
app.use("/api",router);

app.listen(port,()=>{
    console.log(`Server on running port ${port}`);
    connectDB();
})