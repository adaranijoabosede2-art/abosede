import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config();

//connecting the database to the backend
const connectDB = async () =>{
    try{
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("database connected");
    } catch (err) {
        console.error("failed to connect to the database");
        process.exit(1);
    }
};
export default connectDB;