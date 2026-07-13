const mongoose = require("mongoose");
const User = require("./user.model");
const Nation = require("./nation.model");
const Food = require("./food.model");

const db = {}

// Define schema
db.User = User;
db.Nation = Nation;
db.Food = Food; 


module.exports = db;
