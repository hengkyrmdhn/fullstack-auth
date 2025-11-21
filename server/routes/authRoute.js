const express = require("express");
const route = express.Router();
const authController = require("../controllers/authController");
const auth = require("../middleware/auth");

route.post("/register", authController.register);
route.post("/login", authController.login);
route.get("/profile", auth, authController.getProfile);

module.exports = route;
