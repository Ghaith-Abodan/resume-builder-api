import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";

import resumeRouter from "./routes/resumeRoutes.js";
import userRouter from "./routes/userRoutes.js";
import aiRouter from "./routes/aiRoutes.js";

// Database connection

await connectDB();
const app=express();
const PORT =process.env.PORT || 3000;

app.use(cors())
app.use(express.json())


app.get('/',(req,res)=> res.send("Server is Live..."))
app.use('/api/users',userRouter)
app.use('/api/resumes',resumeRouter)
app.use('/api/ai',aiRouter)

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})