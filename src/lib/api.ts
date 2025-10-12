// 🌐 API Client
// Cliente HTTP configurado com axios para chamar as APIs do backend

import axios, { AxiosError } from 'axios'

// Cria instância do axios
export const api = axios.create({
  baseURL: '/api', // Todas as requisições começam com /api
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Envia cookies automaticamente
})

// 🔒 Interceptor de Request - Adiciona token do localStorage
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

// 🔄 Interceptor de Response - Redireciona em 401
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// 📝 Exporta a instância configurada
export default api
