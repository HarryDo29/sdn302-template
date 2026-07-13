const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Define schema
const foodSchema = new Schema({
    foodName: { type: String, required: true, unique: true},
    foodDescription: { type: String, required: true},
    imageUrl: {type: String, required: true},
    calories: {type: Number, required: true, min: 700, max: 1500},
    rating: {type: Number, required: true, min: 1, max: 5},
    isVegetarian: {type: Boolean, default: false},
    nation: {type: mongoose.Schema.Types.ObjectId, ref: "Nations", required: true},
    }, { timestamps: true, }
);

const Food = mongoose.model("Foods", foodSchema);

module.exports = Food;
