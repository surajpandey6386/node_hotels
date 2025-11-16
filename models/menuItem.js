const mongoose = require("mongoose");
const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  taste: {
    type: String,
    enum: ["sweet", "spicy", "sour"],
    required: true,
  },
  is_Drink: {
    type: Boolean,
    default: false,
  },
  ingredients: {
    type: [String],
    default: [],
  },
  numOfSales: {
    type: Number,
    default: 0,
  },
});
//create person model
const items = mongoose.model("items", menuItemSchema);
module.exports = items;
