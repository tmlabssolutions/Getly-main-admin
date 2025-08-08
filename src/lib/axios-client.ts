import axios from "axios";

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api";

const axiosClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
    // Add other default headers here
  },
  // You can add timeout, withCredentials, etc. here if needed
});

// Create a function to set auth token
export const setAuthToken = (token: string | null) => {
  if (token) {
    axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axiosClient.defaults.headers.common['Authorization'];
  }
};

axiosClient.interceptors.response.use(
  response => {
    console.log("Api response", response);
    return response;
  },
  error => {
    console.log("Api error", error);
    return Promise.reject(error);
  }
);

export default axiosClient;
