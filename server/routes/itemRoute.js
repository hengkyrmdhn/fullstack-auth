const express = require("express");
const route = express.Router();
const itemController = require("../controllers/itemController");
const auth = require("../middleware/auth");

// Semua route item memerlukan autentikasi
route.post("/", auth, itemController.createItem);
route.get("/", auth, itemController.getAllItems);
route.get("/:id", auth, itemController.getItemById);
route.put("/:id", auth, itemController.updateItem);
route.delete("/:id", auth, itemController.deleteItem);

module.exports = route;
