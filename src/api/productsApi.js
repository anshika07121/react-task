import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

export const fetchProducts = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const fetchSingleProduct = async (productId) => {
    const res = await axios.get(`${API_URL}/${productId}`);
    return res.data;
}

export const updateProduct = async ({ id, updatedData }) => {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData)
  });

  return res.json();
};

export const deleteProduct = async (productId) => {
    const res = await axios.delete(`${API_URL}/${productId}`);
    return res.data;
}