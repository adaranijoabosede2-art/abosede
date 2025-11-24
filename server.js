import express from "express";
import connectDB from "./config/database.js";

import userRoute from "./route/userRoute.js";
import cookiePerser from "cookie-parser";
import dotenv from "dotenv"
import cors from "cors"

dotenv.config();
connectDB()
const app = express();

app.use(cookiePerser());
app.use(
cors({
    origin: "http://127.0.0.1:5500",
    credentials: true,
}));

app.use(express.json());

const PORT = 2000;

app.get("/", (req, res) => {
    res.send("welcome home");
});

app.use("/api", userRoute);

app.listen(PORT, () =>{
    console.log(`server is running on port http://localhost:${PORT}`);
});
