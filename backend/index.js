import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/auth.js"; 

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Use router
app.use("/api/auth", authRoutes);


// connect to mongodb
mongoose.connect("mongodb://127.0.0.1:27017/aistudyplanner")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
import studyRoutes from "./routes/study.js";

app.use("/api/study", studyRoutes);

