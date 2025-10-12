// 🌐 API Client
// Cliente HTTP configurado com axios para chamar as APIs do backend

import axios from 'axios'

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

// 🔄 Interceptor de Response - Tenta refresh automático em 401
let isRefreshing = false
let failedQueue: Array<{
  resolve: (value: any) => void
  reject: (reason?: any) => void
}> = []

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })
  failedQueue = []
}

api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config

    // Se recebeu 401 e ainda não tentou refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Já está refreshing, coloca na fila
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then(token => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return api(originalRequest)
          })
          .catch(err => Promise.reject(err))
      }

      originalRequest._retry = true
      isRefreshing = true

      const refresh_token = localStorage.getItem('refresh_token')

      if (!refresh_token) {
        // Não tem refresh token, faz logout
        isRefreshing = false
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        window.location.href = '/login'
        return Promise.reject(error)
      }

      try {
        // Tenta renovar o token
        const response = await api.post('/auth/refresh', { refresh_token })
        const { session } = response.data

        // Atualiza localStorage com novos tokens
        localStorage.setItem('access_token', session.access_token)
        localStorage.setItem('refresh_token', session.refresh_token)

        // Atualiza header da requisição original
        originalRequest.headers.Authorization = `Bearer ${session.access_token}`

        processQueue(null, session.access_token)
        isRefreshing = false

        // Tenta novamente a requisição original
        return api(originalRequest)
      } catch (refreshError) {
        // Refresh falhou, faz logout
        processQueue(refreshError, null)
        isRefreshing = false
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')

        // Chama logout para limpar cookies também
        await fetch('/api/auth/logout', { method: 'POST' })

        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

// 📝 Exporta a instância configurada
export default api
