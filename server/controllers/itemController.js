const { Item } = require("../models");

// Create - Menambah item baru
exports.createItem = async (req, res) => {
  try {
    const { name, stock } = req.body;

    // Validasi input
    if (!name || stock === undefined) {
      return res.status(400).json({ message: "Name dan stock harus diisi" });
    }

    const item = await Item.create({
      name,
      stock,
    });

    res.status(201).json({
      message: "Item berhasil dibuat",
      data: item,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Read - Mendapatkan semua item
exports.getAllItems = async (req, res) => {
  try {
    const items = await Item.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      message: "Data item berhasil diambil",
      data: items,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Read - Mendapatkan item berdasarkan ID
exports.getItemById = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id);

    if (!item) {
      return res.status(404).json({ message: "Item tidak ditemukan" });
    }

    res.status(200).json({
      message: "Data item berhasil diambil",
      data: item,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update - Mengupdate item berdasarkan ID
exports.updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, stock } = req.body;

    const item = await Item.findByPk(id);

    if (!item) {
      return res.status(404).json({ message: "Item tidak ditemukan" });
    }

    // Update item
    await item.update({
      name: name || item.name,
      stock: stock !== undefined ? stock : item.stock,
    });

    res.status(200).json({
      message: "Item berhasil diupdate",
      data: item,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete - Menghapus item berdasarkan ID
exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id);

    if (!item) {
      return res.status(404).json({ message: "Item tidak ditemukan" });
    }

    await item.destroy();

    res.status(200).json({
      message: "Item berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
