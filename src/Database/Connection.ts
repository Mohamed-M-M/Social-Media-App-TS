import mongoose from "mongoose";

export async function connectDB()
{
   await mongoose.connect(process.env.DB_URL as string)
   .then(()=>{
    console.log("Database connected succesfully");
   })
   .catch((err)=>{
    console.log("Failed to connect to Database", err);
   });
}