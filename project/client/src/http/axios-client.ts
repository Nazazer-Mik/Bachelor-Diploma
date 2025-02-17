import axios, { AxiosError } from "axios";

const $api = axios.create({
  withCredentials: true,
  baseURL: import.meta.env.VITE_ENDPOINT_ADDRESS,
});

// $api.interceptors.request.use((config) => {
//   config.headers.Authorization = `Bearer ${localStorage.getItem("accessToken")}`;
//   return config;
// });

// $api.interceptors.response.use(null, (error) => {
//   if (error instanceof AxiosError) {
//     if (error.status === 401) {

//     }
//   }
// });

export default $api;
