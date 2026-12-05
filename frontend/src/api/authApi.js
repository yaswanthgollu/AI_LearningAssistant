import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('learnflow_token');
    if(token)
    {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

export async function registerApi(payload) {
    const {data} = await apiClient.post('/auth/register', payload);
    return data;
}

export async function loginApi(payload) {
    const { data } = await apiClient.post('/auth/login', payload);
    return data;
}

export async function fetchMeApi() {
  const { data } = await apiClient.get('/auth/me');
  return data.user;
}
