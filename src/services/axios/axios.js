import axios from "axios";

const baseURL =  "https://127.0.0.1:8000/";

const axiosInstance = axios.create({
  baseURL: baseURL,
  timeout: 5000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  }
});

export default axiosInstance

// axiosInstance.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("access_token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// axiosInstance.interceptors.response.use(
//   (reponse) => {
//     return reponse;
//   },
//   async function (error) {
//     const originalRequest = error.config;

//     if (typeof originalRequest === "undefined") {
//       alert(
//         "A server error has ocurred" +
//         "looks like CORS might be the problem" +
//         "Sorry about this we will fix it shortly..."
//       );
//       return Promise.reject(error);
//     }

//     if (
//       error.status === 401 &&
//       originalRequest.url === baseURL + "auth/convert-token/"
//     ) {
//       window.location.href = "/authentication/management";
//       return Promise.reject(error);
//     }

//     if (
//       error.data.detail === "Invalid token header. No credentials provided." &&
//       error.status === 401 &&
//       error.statusText === "Unauthorized"
//       ) {
//       const refreshToken = localStorage.getItem("refresh_token");
//       const expTime = localStorage.getItem("expires_in");
//       const tokenTimeStamp = localStorage.getItem("time_created");

//       if (expTime && refreshToken) {
//         const now = Math.ceil(Date.now() / 1000);
//         const tokenExp = tokenTimeStamp + expTime;

//         if (tokenExp > now) {
//           return axiosInstance
//             .post("auth/convert-token/", {
//               grant_type: "refresh_token",
//               refresh_token: refreshToken,
//               client_id: import.meta.env.VITE_CLIENT_ID,
//               client_secret: import.meta.env.VITE_CLIENT_SECRET,
//             })
//             .then(response => {
//               console.log(response);
//               localStorage.setItem("access_token", response.data.access);
//               localStorage.setItem("refresh_token", response.data.refresh);

//               axiosInstance.defaults.headers["Authorization"] =
//                 "Bearer " + response.data.access;
//               originalRequest.headers["Authorization"] =
//                 "Bearer " + response.data.access;

//               return axiosInstance(originalRequest);
//             })
//             .catch(e => console.log(e));
//         } else {
//           console.log("Refresh token is expired", tokenExp, now);
//           window.location.href = "/authentication/management";
//         }
//       } else {
//         console.log("Refresh token not available.");
//         window.location.href = "/authentication/management/";
//       }
//     }

//     return Promise.reject(error)
//   }
// )
