import axios from "axios";
import { SWAP_API_KEY, SWAP_CLIENT_ID, SWAP_URL } from "@/config";
import { store } from "@/redux/store";

const swapApi = axios.create({
  baseURL: SWAP_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

swapApi.interceptors.request.use(
  async (config) => {
    const { swapAccessToken } = store.getState().user;

    config.headers["X-API-Key"] = SWAP_API_KEY;
    config.headers["X-CLIENT-ID"] = SWAP_CLIENT_ID;

    if (swapAccessToken) {
      config.headers.Authorization = `Bearer ${swapAccessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default swapApi;
