const { Karyawan } = require("../models");

// Create - Menambah karyawan baru
exports.createKaryawan = async (req, res) => {
  try {
    const { nama, jabatan } = req.body;

    // Validasi input
    if (!nama || !jabatan) {
      return res.status(400).json({ message: "Nama dan jabatan harus diisi" });
    }

    const karyawan = await Karyawan.create({
      nama,
      jabatan,
    });

    res.status(201).json({
      message: "Karyawan berhasil dibuat",
      data: karyawan,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Read - Mendapatkan semua karyawan
exports.getAllKaryawan = async (req, res) => {
  try {
    const karyawan = await Karyawan.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      message: "Data karyawan berhasil diambil",
      data: karyawan,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Read - Mendapatkan karyawan berdasarkan ID
exports.getKaryawanById = async (req, res) => {
  try {
    const { id } = req.params;

    const karyawan = await Karyawan.findByPk(id);

    if (!karyawan) {
      return res.status(404).json({ message: "Karyawan tidak ditemukan" });
    }

    res.status(200).json({
      message: "Data karyawan berhasil diambil",
      data: karyawan,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update - Mengupdate karyawan berdasarkan ID
exports.updateKaryawan = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama, jabatan } = req.body;

    const karyawan = await Karyawan.findByPk(id);

    if (!karyawan) {
      return res.status(404).json({ message: "Karyawan tidak ditemukan" });
    }

    // Update karyawan
    await karyawan.update({
      nama: nama || karyawan.nama,
      jabatan: jabatan || karyawan.jabatan,
    });

    res.status(200).json({
      message: "Karyawan berhasil diupdate",
      data: karyawan,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete - Menghapus karyawan berdasarkan ID
exports.deleteKaryawan = async (req, res) => {
  try {
    const { id } = req.params;

    const karyawan = await Karyawan.findByPk(id);

    if (!karyawan) {
      return res.status(404).json({ message: "Karyawan tidak ditemukan" });
    }

    await karyawan.destroy();

    res.status(200).json({
      message: "Karyawan berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
