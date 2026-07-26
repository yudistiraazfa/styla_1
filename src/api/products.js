import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/products`;

// All products
export const getAllProducts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Women products
export const getWomenProducts = async () => {
  const response = await axios.get(`${API_URL}/women`);
  return response.data;
};

// Men products
export const getMenProducts = async () => {
  const response = await axios.get(`${API_URL}/men`);
  return response.data;
};

// Recommendation products
export const getRecommendationProducts = async () => {
  const response = await axios.get(`${API_URL}/recommendation`);
  return response.data;
};

// Detail product
export const getDetailProduct = async (productId) => {
  const response = await axios.get(`${API_URL}/${productId}`);
  return response.data;
};
