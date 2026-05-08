const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
  },
  category: {
    type: String,
    default:" "    
  },
  price: {
    type: Number,
    required: [true, "Product price is required"],
  },
  time: {
    type: Date,
    default: Date.now,
  },
  description: {
    type: String,
    default: "",
  },
  isDeleted: {
    type: Boolean,
    default: false,
  }
});

Product= mongoose.model("Product", productSchema);
module.exports= Product;
