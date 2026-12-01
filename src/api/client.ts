import axios from 'axios';
import { normalizeApi } from './normalize';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor - unwrap backend response format { success, data, message }
apiClient.interceptors.response.use(
  (response) => {
    // Backend wraps data in { success, data } - extract data
    if (response.data && typeof response.data === 'object' && 'data' in response.data) {
      return { ...response, data: normalizeApi(response.data.data) };
    }
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
