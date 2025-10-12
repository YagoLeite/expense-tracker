// 🔐 LOGIN - Fazer login do usuário
// Função pura que pode ser usada no Server OU Client

import api from '@/lib/api'
import { LoginInput } from '@/types/database'

export interface LoginResponse {
  message: string
  user: {
    id: string
    email: string
  }
  profile: {
    id: string
    first_name: string
    last_name: string
  }
  session: {
    access_token: string
    refresh_token: string
    expires_at: number
  }
}

export async function login({
  email,
  password,
}: LoginInput): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/login', {
    email,
    password,
  })

  // Salva os tokens no localStorage (para o axios interceptor)
  // Os cookies já são setados automaticamente pela API via Set-Cookie
  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', response.data.session.access_token)
    localStorage.setItem('refresh_token', response.data.session.refresh_token)
  }

  return response.data
}
