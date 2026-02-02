import foodModel from "../models/foodModel.js";
import fs from 'fs';

// add food item
const addFood = async (req, resp) => {
    let image_filename = `${req.file.filename}`;
    const food = new foodModel({
        name:req.body.name,
        description:req.body.description,
        price:req.body.price,
        category:req.body.category,
        image:image_filename
    })
    try {
        await food.save();
        resp.json({success:true, message:"Food Added"})
    } catch (error) {
        console.log(error);
        resp.json({success:false, message:"Error addFood"});
    }
}

// all food list
const listFood = async (req, resp) => {
    try {
        const foods = await foodModel.find({});
        resp.json({success: true, data: foods});
    } catch (error) {
        console.log(error)
        resp.json({success:false, message:"Error listFood"});
    }
}

// remove food item
const removeFood = async (req, resp) => {
    try {
        const food = await foodModel.findById(req.body.id); // it find the foodModel using id.
        fs.unlink(`uploads/${food.image}`, ()=>{}); //using this we delete image from uploads folder.
        await foodModel.findByIdAndDelete(req.body.id); // it delete data from mongo database.
        resp.json({success:true, message:"Food Removed"});
    } catch (error) {
        console.log(error);
        resp.json({success:false, message:"Error removeFood"});
    }
}

export {addFood, listFood,removeFood}