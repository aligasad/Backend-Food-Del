import mongoose from "mongoose";
export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://greatstackb:Asad3884@cluster0.u32dzfl.mongodb.net/food-delivary').then(()=> console.log("DB Connected"));
}