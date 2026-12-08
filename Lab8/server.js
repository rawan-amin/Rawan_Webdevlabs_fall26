const express = require("express");
const mongoose = require("mongoose");
const postRouter = require("./routes/postRouter");

const app = express();
app.use(express.static("public"));

// Middleware
app.use(express.json());

// MongoDB Atlas Connection
const uri =
  "mongodb+srv://rawanskr2005_db_user:0000@cluster0.39dxgqo.mongodb.net/twitterApp?retryWrites=true&w=majority";

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Successful Connection to MongoDB");
  } catch (error) {
    console.log("MongoDB connection error:", error);
  }
};

databaseConnect();

// Routes
app.use("/posts", postRouter);

// ---------- Start the server ----------
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});