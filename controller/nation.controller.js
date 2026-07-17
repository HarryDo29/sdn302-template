// const bcryptjs = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const db = require("../models");

// module.exports = {
//   getAllNations: async (req, res) => {
//     try {
//       const nations = await db.Nation.find();
//       res.status(200).json(nations);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },

//   createNation: async (req, res) => {
//     try {
//       const { nationName, continent } = req.body;
//       const newNation = new db.Nation({ nationName, continent });
//       await newNation.save();
//       res.status(201).json(newNation);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     } 
//   },

//   getNationById: async (req, res) => {
//     try {
//       const id = req.params.id;
//       const nation = await db.Nation.findById(id);
//       if (!nation) {
//         return res.status(404).json({ message: "Nation not found" });
//       }
//       res.status(200).json(nation);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     } 
//   },  

//   updateNation: async (req, res) => {
//     try {
//       const id = req.params.id;
//       const { nationName, continent } = req.body;

//       const updatedNation = await db.Nation.findByIdAndUpdate(
//         id,
//         { nationName, continent },
//         { new: true }
//       );  

//       if (!updatedNation) {
//         return res.status(404).json({ message: "Nation not found" });
//       }
//       res.status(200).json(updatedNation);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
  
//   deleteNation: async (req, res) => {
//     try {
//       const id = req.params.id;
//       const food = await db.Food.findOne({ nation: id });
//       if (food) {
//         return res.status(400).json({ message: "Cannot delete with associated foods" });
//       }
//       const deletedNation = await db.Nation.findByIdAndDelete(id);
//       if (!deletedNation) {
//         return res.status(404).json({ message: "Nation not found" });
//       }
//       res.status(200).json({ message: "Nation deleted successfully" });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
// };
