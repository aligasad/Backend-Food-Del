import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js';
import 'dotenv/config';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import mongoose from 'mongoose';


// app config
const app = express();

const port = process.env.PORT || 4000;

// middleware
app.use(express.json()); 
app.use(cors());

// DB CONNECTION
connectDB();

let isConnected = false;
async function connectedToMongoDB() {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        isConnected = true;
        console.log("Connected to MongoDB");
    } catch(error) {
        console.log("MongoDB connection error:", error);
        isConnected = false;
    }
}

// api endpoints
app.use("/api/food", foodRouter);
app.use("/images",express.static('uploads'));
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.get("/", (req, resp)=> {
    resp.send('API Working');
})

export default app;