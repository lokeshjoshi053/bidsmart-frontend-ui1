import axios from "axios";
import { SUBGRAPH_API_KEY, SUBGRAPH_URL } from "@/config";

const graphQueryApi = axios.create({
  baseURL: SUBGRAPH_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

graphQueryApi.interceptors.request.use(
  async (config) => {
    const accessToken = SUBGRAPH_API_KEY;
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default graphQueryApi;
