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

  // Salva tokens no localStorage para axios usar nos headers
  // Cookies HTTP-only são para SSR (servidor consegue ler)
  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', response.data.session.access_token)
    localStorage.setItem('refresh_token', response.data.session.refresh_token)
  }

  return response.data
}
