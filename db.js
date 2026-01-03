const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/employeeDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("DB Connection Error:", err));
