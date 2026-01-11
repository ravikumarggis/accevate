import axios, { AxiosInstance } from "axios";

const API_BASE_URL = "https://aapsuj.accevate.co/flutter-api";

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
