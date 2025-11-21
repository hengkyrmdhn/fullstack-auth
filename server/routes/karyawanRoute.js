const express = require("express");
const route = express.Router();
const karyawanController = require("../controllers/karyawanController");
const auth = require("../middleware/auth");

// Semua route karyawan memerlukan autentikasi
route.post("/", auth, karyawanController.createKaryawan);
route.get("/", auth, karyawanController.getAllKaryawan);
route.get("/:id", auth, karyawanController.getKaryawanById);
route.put("/:id", auth, karyawanController.updateKaryawan);
route.delete("/:id", auth, karyawanController.deleteKaryawan);

module.exports = route;
