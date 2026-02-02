import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    password:{type:String, require:true},
    cartData:{type:Object, default:{}}
},{minimize:false}) //{minimize:false} ye false karenge to this cartData will be created without any data, otherwise not.

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;