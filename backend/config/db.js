import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://pashudulhani:Cool125436@cluster0.s5andnw.mongodb.net/food-del"
    )
    .then(() => {
      console.log("Database conncected succesfully");
    })
    .catch(() => {
      console.log("Database does not conncected successfully.");
    });
};
