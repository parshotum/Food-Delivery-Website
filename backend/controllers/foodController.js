import foodModel from "../models/foodModel.js";
import cloudinary from "../config/cloudinary.js";

// helper to upload buffer directly
const uploadFromBuffer = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "food-delivery" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(fileBuffer);
  });
};

// Add food item
const addFood = async (req, res) => {
  try {
    let result = null;

    if (req.file) {
      // upload buffer instead of file path
      result = await uploadFromBuffer(req.file.buffer);
    }

    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: result?.secure_url || "",
      imageId: result?.public_id || "",
    });

    await food.save();
    res.json({ success: true, message: "Food Added Successfully", food });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error while adding food" });
  }
};

// All food list
const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.json({ success: true, data: foods });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error to list the foods" });
  }
};

// Remove food item
const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findById(req.body.id);
    if (!food) {
      return res.json({ success: false, message: "Food not found" });
    }

    // Delete from Cloudinary if exists
    if (food.imageId) {
      await cloudinary.uploader.destroy(food.imageId);
    }

    await foodModel.findByIdAndDelete(req.body.id);

    res.json({ success: true, message: "Food Removed Successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error to remove food" });
  }
};

export { addFood, listFood, removeFood };
