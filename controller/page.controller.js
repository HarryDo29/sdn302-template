// const db = require("../models");

// // build payload from request body
// const buildItemPayload = (body) => ({
//   // change
// });

// const validateItemPayload = async (payload, currentId = null) => {
//   // validate required fields

//   // add validation for fields in payload

//   // check for unique item name

//   if (existing) {
//     return "Item name must be unique";
//   }

//   // get required fields

//   return null;
// };

// const renderItemsPage = async (req, res, options = {}) => {
//   // get items and details from database
//   // const items;
//   // const categories;

//   res.render("page/items", {
//     title: "Items",
//     items: items,
//     categories: categories,
//     error: null,
//     success: null,
//     ...options,
//   });
// };

// module.exports = {
//   getItemsPage: async (req, res) => {
//     try {
//       await renderItemsPage(req, res);
//     } catch (error) {
//       res.status(500).render("page/items", {
//         title: "Items",
//         items: [],
//         categories: [],
//         error: error.message,
//         success: null,
//       });
//     }
//   },

//   createItem: async (req, res) => {
//     try {
//       const payload = buildItemPayload(req.body);
//       const validation = await validateItemPayload(payload);

//       if (validation) {
//         return renderItemsPage(req, res, { error: validation });
//       }

//       // create new item in database

//       await renderItemsPage(req, res, { success: "Item created successfully" });
//     } catch (error) {
//       await renderItemsPage(req, res, { error: error.message });
//     }
//   },

//   handleItemById: async (req, res) => {
//     try {
//       // delete action
//       if (req.body.action === "delete") {
//         // find and delete item by id

//         if (!deletedItem) {
//           return renderItemsPage(req, res, { error: "Delete failed" });
//         }
//         return renderItemsPage(req, res, { success: "Item deleted successfully" });
//       }

//       // update item details
//       const payload = buildItemPayload(req.body);
//       const validation = await validateItemPayload(payload, req.params.id);

//       if (validation) {
//         return renderItemsPage(req, res, { error: validation });
//       }

//       // find and update item by id
//       // const updatedItem = await db.Food.findByIdAndUpdate(req.params.id, payload, {
//       //   new: true,
//       //   runValidators: true,
//       // });

//       if (!updatedItem) {
//         return renderItemsPage(req, res, { error: "Update failed" });
//       }

//       await renderItemsPage(req, res, { success: "Item updated successfully" });
//     } catch (error) {
//       await renderItemsPage(req, res, { error: error.message });
//     }
//   },
// };
