import mongoose from "mongoose";

const connectDB=async()=>{
    try{
       mongoose.connection.on("connected",()=>{
        console.log("Database connected successfully")
       })
       mongoose.connection.on("error", (err) => {
            console.log("MongoDB connection error:", err);
        });
       let mongodbURL=process.env.MONGODB_URL;
       const projectName="resume-builder";

       if(!mongodbURL){
        throw new Error("MOGODB_URL environment variable not set");
       }

       if(mongodbURL.endsWith('/')){
        mongodbURL=mongodbURL.slice(0,-1)
       }

       await mongoose.connect(`${mongodbURL}/${projectName}`)
    }catch(error){
        console.log("Error connecting to MongoDB",error)
        process.exit(1);
    }
}

export default connectDB