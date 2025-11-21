import React, { useState, useEffect } from "react";
import { Container, Table, Button, Modal, Form, Alert, Spinner } from "react-bootstrap";
import karyawanService from "../services/karyawanService";

const Karyawan = () => {
  const [karyawan, setKaryawan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [currentKaryawan, setCurrentKaryawan] = useState(null);
  const [formData, setFormData] = useState({
    nama: "",
    jabatan: "",
  });

  // Load karyawan saat komponen dimount
  useEffect(() => {
    loadKaryawan();
  }, []);

  const loadKaryawan = async () => {
    try {
      setLoading(true);
      const data = await karyawanService.getAllKaryawan();
      setKaryawan(data.data || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Gagal memuat data karyawan");
    } finally {
      setLoading(false);
    }
  };

  const handleShowModal = (karyawan = null) => {
    if (karyawan) {
      // Edit mode
      setCurrentKaryawan(karyawan);
      setFormData({
        nama: karyawan.nama,
        jabatan: karyawan.jabatan,
      });
    } else {
      // Create mode
      setCurrentKaryawan(null);
      setFormData({
        nama: "",
        jabatan: "",
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setCurrentKaryawan(null);
    setFormData({ nama: "", jabatan: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      if (currentKaryawan) {
        // Update
        await karyawanService.updateKaryawan(currentKaryawan.id, formData);
        setSuccess("Karyawan berhasil diupdate!");
      } else {
        // Create
        await karyawanService.createKaryawan(formData);
        setSuccess("Karyawan berhasil ditambahkan!");
      }
      handleCloseModal();
      loadKaryawan();
    } catch (err) {
      setError(err.response?.data?.message || "Gagal menyimpan karyawan");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus karyawan ini?")) {
      try {
        await karyawanService.deleteKaryawan(id);
        setSuccess("Karyawan berhasil dihapus!");
        loadKaryawan();
      } catch (err) {
        setError(err.response?.data?.message || "Gagal menghapus karyawan");
      }
    }
  };

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Karyawan Management</h1>
        <Button variant="primary" onClick={() => handleShowModal()}>
          Tambah Karyawan
        </Button>
      </div>

      {error && (
        <Alert variant="danger" onClose={() => setError("")} dismissible>
          {error}
        </Alert>
      )}
      {success && (
        <Alert variant="success" onClose={() => setSuccess("")} dismissible>
          {success}
        </Alert>
      )}

      <Table striped bordered hover>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Jabatan</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {karyawan.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                Tidak ada data karyawan
              </td>
            </tr>
          ) : (
            karyawan.map((k, index) => (
              <tr key={k.id}>
                <td>{index + 1}</td>
                <td>{k.nama}</td>
                <td>{k.jabatan}</td>
                <td>
                  <Button variant="warning" size="sm" className="me-2" onClick={() => handleShowModal(k)}>
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(k.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Modal Form */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{currentKaryawan ? "Edit Karyawan" : "Tambah Karyawan"}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Nama</Form.Label>
              <Form.Control type="text" name="nama" value={formData.nama} onChange={handleChange} placeholder="Masukkan nama karyawan" required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Jabatan</Form.Label>
              <Form.Control type="text" name="jabatan" value={formData.jabatan} onChange={handleChange} placeholder="Masukkan jabatan" required />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Batal
            </Button>
            <Button variant="primary" type="submit">
              {currentKaryawan ? "Update" : "Simpan"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default Karyawan;
