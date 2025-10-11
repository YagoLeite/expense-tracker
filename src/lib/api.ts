// 🌐 API Client
// Cliente HTTP configurado com axios para chamar as APIs do backend

import axios, { AxiosError } from 'axios'

// Cria instância do axios
export const api = axios.create({
  baseURL: '/api', // Todas as requisições começam com /api
  headers: {
    'Content-Type': 'application/json',
  },
})

// 🔒 Interceptor de Request - Adiciona token automaticamente
api.interceptors.request.use(
  config => {
    // Pega o token do localStorage (se existir)
    const token = localStorage.getItem('access_token')

    if (token) {
      // Adiciona o token no header Authorization
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 🔄 Interceptor de Response - Tratamento de erros
api.interceptors.response.use(
  response => {
    // Se a requisição foi bem sucedida, só retorna a resposta
    return response
  },
  async (error: AxiosError) => {
    const originalRequest = error.config

    // Se o erro for 401 (não autorizado) e não for a rota de refresh
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest.url?.includes('/auth/refresh')
    ) {
      try {
        // Tenta renovar o token
        const refreshToken = localStorage.getItem('refresh_token')

        if (refreshToken) {
          const { data } = await axios.post('/api/auth/refresh', {
            refresh_token: refreshToken,
          })

          // Salva os novos tokens
          localStorage.setItem('access_token', data.session.access_token)
          localStorage.setItem('refresh_token', data.session.refresh_token)

          // Refaz a requisição original com o novo token
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${data.session.access_token}`
          }

          return api(originalRequest)
        }
      } catch (refreshError) {
        // Se falhar ao renovar, limpa tudo e redireciona pro login
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        window.location.href = '/login'

        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

// 📝 Exporta a instância configurada
export default api
