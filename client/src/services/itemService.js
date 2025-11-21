import api from "./api";

const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
};

const getAllItems = async () => {
  const response = await api.get("/items", {
    headers: getAuthHeader(),
  });
  return response.data;
};

const getItemById = async (id) => {
  const response = await api.get(`/items/${id}`, {
    headers: getAuthHeader(),
  });
  return response.data;
};

const createItem = async (itemData) => {
  const response = await api.post("/items", itemData, {
    headers: getAuthHeader(),
  });
  return response.data;
};

const updateItem = async (id, itemData) => {
  const response = await api.put(`/items/${id}`, itemData, {
    headers: getAuthHeader(),
  });
  return response.data;
};

const deleteItem = async (id) => {
  const response = await api.delete(`/items/${id}`, {
    headers: getAuthHeader(),
  });
  return response.data;
};

const itemService = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};

export default itemService;
