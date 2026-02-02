import express from 'express';
import { addFood, listFood, removeFood } from '../controllers/foodController.js';
import multer from 'multer';

const foodRouter = express.Router();



// Image Store Engine -- --- --- --- --
const storage = multer.diskStorage({
    destination: "uploads",
    filename:(req,file,callbackfn) => {
        return callbackfn(null, `${Date.now()}${file.originalname}`); //it will create a unique name
    }
})


const upload = multer({storage:storage}); // (middleware upload) using this we can store the image in upload folder

foodRouter.post("/add",upload.single("image"), addFood); //we have use the upload middleware to store image
foodRouter.get("/list", listFood)
foodRouter.post("/remove", removeFood);





export default foodRouter