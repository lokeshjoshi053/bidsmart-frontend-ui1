import axios from "axios";
import { getAccessToken } from "@privy-io/react-auth";
import { BACKEND_URL } from "@/config";
import { store } from "@/redux/store";
import { addAccessToken } from "@/redux/userSlice";

const bidSmartApi = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

bidSmartApi.interceptors.request.use(
  async (config) => {
    const { accessToken } = store.getState().user;
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

bidSmartApi.interceptors.response.use(
  (response) => response, // Pass through successful responses
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Avoid infinite loops
      try {
        const newAccessToken = await getAccessToken();
        // Attach the new token to the original request
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        store.dispatch(addAccessToken(newAccessToken!));
        // Retry the original request with the new token
        return bidSmartApi(originalRequest);
      } catch (refreshError) {
        console.error("Failed to refresh token:", refreshError);
        // Handle token refresh failure, e.g., redirect to login
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error); // Reject if not a 401 or retry failed
  }
);

export default bidSmartApi;
