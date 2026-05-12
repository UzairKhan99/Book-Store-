import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bookRoutes from "./routes/bookRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MongoDbUrl = process.env.MONGO_URI;

mongoose
  .connect(MongoDbUrl)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.use("/", bookRoutes);

app.listen(PORT, () => {
  console.log(`App is running on port: ${PORT}`);
});
