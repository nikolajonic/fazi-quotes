import axios, { AxiosError } from "axios";
import type { AxiosResponse } from "axios";
import { local } from "../config";
import { ACCESS_TOKEN } from "./session";

export const axiosCore = axios.create({
  baseURL: local.apiGateway.URL,
});

axiosCore.interceptors.request.use((config) => {
  const token = localStorage.getItem(ACCESS_TOKEN);
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

axiosCore.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const original = error.config as any;
    if (original && error.response?.status === 401 && !original._retry) {
      original._retry = true;

      localStorage.removeItem(ACCESS_TOKEN);
    }
    return Promise.reject(error);
  }
);
