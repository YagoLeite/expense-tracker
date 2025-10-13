// 🌐 API Client
// Cliente HTTP configurado com axios para chamar as APIs do backend

import axios, { AxiosError, AxiosRequestConfig } from 'axios'

interface RetryableAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean
}

let refreshPromise: Promise<void> | null = null

async function logoutAndRedirect() {
  try {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
  } catch {
    // Ignora erro
  }

  if (typeof window !== 'undefined') {
    window.location.href = '/login'
  }
}

async function ensureRefresh(): Promise<void> {
  if (!refreshPromise) {
    refreshPromise = fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    })
      .then(async response => {
        if (!response.ok) {
          throw new Error('Refresh token inválido')
        }
      })
      .finally(() => {
        refreshPromise = null
      })
  }

  await refreshPromise
}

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
    const axiosError = error as AxiosError
    const originalRequest = axiosError.config as
      | RetryableAxiosRequestConfig
      | undefined

    const status = axiosError.response?.status

    const isAuthRefreshRequest = originalRequest?.url?.includes('/auth/refresh')

    if (!originalRequest) {
      if (status === 401 && !isAuthRefreshRequest) {
        await logoutAndRedirect()
      }

      return Promise.reject(error)
    }

    if (status === 401 && !originalRequest._retry && !isAuthRefreshRequest) {
      originalRequest._retry = true

      try {
        await ensureRefresh()
        return api(originalRequest)
      } catch {
        await logoutAndRedirect()
        return Promise.reject(error)
      }
    }

    if (status === 401 && !isAuthRefreshRequest) {
      await logoutAndRedirect()
    }

    return Promise.reject(error)
  }
)

// 📝 Exporta a instância configurada
export default api
