import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(process.env.MONGO_URL
    )
    .then(() => {
      console.log("Database conncected succesfully");
    })
    .catch(() => {
      console.log("Database does not conncected successfully.");
    });
};
