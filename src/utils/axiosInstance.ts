import { config } from '@/config/env';
import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: config.api.url,
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});
