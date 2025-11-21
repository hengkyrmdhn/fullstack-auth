import api from "./api";

const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
};

const getAllKaryawan = async () => {
  const response = await api.get("/karyawan", {
    headers: getAuthHeader(),
  });
  return response.data;
};

const getKaryawanById = async (id) => {
  const response = await api.get(`/karyawan/${id}`, {
    headers: getAuthHeader(),
  });
  return response.data;
};

const createKaryawan = async (karyawanData) => {
  const response = await api.post("/karyawan", karyawanData, {
    headers: getAuthHeader(),
  });
  return response.data;
};

const updateKaryawan = async (id, karyawanData) => {
  const response = await api.put(`/karyawan/${id}`, karyawanData, {
    headers: getAuthHeader(),
  });
  return response.data;
};

const deleteKaryawan = async (id) => {
  const response = await api.delete(`/karyawan/${id}`, {
    headers: getAuthHeader(),
  });
  return response.data;
};

const karyawanService = {
  getAllKaryawan,
  getKaryawanById,
  createKaryawan,
  updateKaryawan,
  deleteKaryawan,
};

export default karyawanService;
