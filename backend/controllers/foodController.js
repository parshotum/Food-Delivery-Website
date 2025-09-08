import foodModel from "../models/foodModel.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// Add food item
const addFood = async (req, res) => {
  try {
    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "food-delivery",
    });

    // remove temp file after upload
    fs.unlinkSync(req.file.path);

    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: result.secure_url,   // URL from Cloudinary
      imageId: result.public_id,  // public_id for deletion
    });

    await food.save();
    res.json({ success: true, message: "Food Added Successfully", food });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error while adding food" });
  }
};

// All food list
const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.json({ success: true, data: foods });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error to list the foods" });
  }
};

// Remove food item
const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findById(req.body.id);
    if (!food) {
      return res.json({ success: false, message: "Food not found" });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(food.imageId);

    await foodModel.findByIdAndDelete(req.body.id);

    res.json({ success: true, message: "Food Removed Successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error to remove food" });
  }
};

export { addFood, listFood, removeFood };
