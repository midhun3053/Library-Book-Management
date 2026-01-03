const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/libraryDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// 👇 THIS MUST BE A FUNCTION
const bookRoutes = require("./routes/bookroutes");

// 👇 If bookRoutes is undefined → ERROR happens
app.use("/books", bookRoutes);

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
