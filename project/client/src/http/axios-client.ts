import axios from "axios";

const $api = axios.create({
  //   withCredentials: true,
  baseURL: import.meta.env.VITE_ENDPOINT_ADDRESS,
});

// $api.interceptors.request.use((config) => {
//   config.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
//   return config;
// });

export default $api;
