// import axios from "axios";
// import accessToken from "./jwt-token-access/accessToken";

// //pass new generated access token here
// const token = accessToken;

// //apply base url for axios
// // const API_URL = "";
// // const API_URL = "https://solara-ebon.vercel.app";
// const API_URL = "http://localhost:3000";

// const axiosApi = axios.create({
//   baseURL: API_URL,
// });

// // axiosApi.defaults.headers.common["Authorization"] = token;

// axiosApi.interceptors.response.use(
//   (response) => response,
//   (error) => Promise.reject(error)
// );

// export async function get(url, config = {}) {
//   return await axiosApi
//     .get(url, { ...config })
//     .then((response) => response.data);
// }

// export async function post(url, data, config = {}) {
//   return axiosApi
//     .post(url, { ...data }, { ...config })
//     .then((response) => response.data);
// }

// export async function put(url, data, config = {}) {
//   return axiosApi
//     .put(url, { ...data }, { ...config })
//     .then((response) => response.data);
// }

// export async function del(url, config = {}) {
//   return await axiosApi
//     .delete(url, { ...config })
//     .then((response) => response.data);
// }


import axios from "axios";
import accessToken from "./jwt-token-access/accessToken";

// Pass new generated access token here
// const token = accessToken;

// Base URL
// const API_URL = "http://localhost:3000"; // change for production
const API_URL = "https://www.solaraordering.com"; 

const axiosApi = axios.create({
  baseURL: API_URL,
});

// axiosApi.defaults.headers.common["Authorization"] = token;

axiosApi.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export async function get(url, config = {}) {
  return await axiosApi
    .get(url, { ...config })
    .then((response) => response.data);
}

export async function post(url, data, config = {}) {
  const isFormData = data instanceof FormData;

  return axiosApi
    .post(url, data, {
      headers: isFormData
        ? { "Content-Type": "multipart/form-data" }
        : { "Content-Type": "application/json" },
      ...config,
    })
    .then((response) => response.data);
}

export async function put(url, data, config = {}) {
  const isFormData = data instanceof FormData;

  return axiosApi
    .put(url, data, {
      headers: isFormData
        ? { "Content-Type": "multipart/form-data" }
        : { "Content-Type": "application/json" },
      ...config,
    })
    .then((response) => response.data);
}

export async function del(url, config = {}) {
  return await axiosApi
    .delete(url, { ...config })
    .then((response) => response.data);
}
