// 🌐 API Client
// Cliente HTTP configurado com axios para chamar as APIs do backend

import axios from 'axios'

// Cria instância do axios
export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Envia cookies automaticamente
})

// 🔄 Interceptor de Response - Redireciona em caso de erro de autenticação
api.interceptors.response.use(
  response => response,
  async error => {
    // Se recebeu 401, limpa tudo e redireciona
    if (error.response?.status === 401) {
      try {
        // Tenta limpar cookies
        await fetch('/api/auth/logout', { method: 'POST' })
      } catch {
        // Ignora erro
      }

      // Redireciona para login
      window.location.href = '/login'
    }

    return Promise.reject(error)
  }
)

// 📝 Exporta a instância configurada
export default api
