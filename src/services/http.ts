import axios from 'axios';
import {
  APP_CONFIG,
  DEFAULT_LANGUAGE,
  STORAGE_KEYS,
} from '../config/app.config';

export interface ApiResponse<T> {
  statusCode: number;
  data: T;
  message?: string;
}

export const httpClient = axios.create({
  baseURL: APP_CONFIG.apiBaseUrl,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

httpClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const lang =
      window.localStorage.getItem(STORAGE_KEYS.LANG) || DEFAULT_LANGUAGE;
    config.headers.set('lang', lang);
  }
  return config;
});

httpClient.interceptors.response.use((response) => response.data);
