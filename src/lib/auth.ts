// 🔐 Funções de Autenticação
// Funções auxiliares para login, registro, etc.

import api from './api'
import { RegisterInput, LoginInput, AuthResponse } from '@/types/database'

// 📝 Registrar novo usuário
export async function register(data: RegisterInput) {
  const response = await api.post<{
    message: string
    user: { id: string; email: string }
    profile: any
  }>('/auth/register', data)

  return response.data
}

// 🔐 Fazer login
export async function login(data: LoginInput) {
  const response = await api.post<{
    message: string
    user: { id: string; email: string }
    profile: any
    session: {
      access_token: string
      refresh_token: string
      expires_at: number
    }
  }>('/auth/login', data)

  // Salva os tokens no localStorage
  localStorage.setItem('access_token', response.data.session.access_token)
  localStorage.setItem('refresh_token', response.data.session.refresh_token)

  return response.data
}

// 👤 Pegar dados do usuário logado
export async function getMe() {
  const response = await api.get<{
    user: { id: string; email: string }
    profile: any
  }>('/auth/me')

  return response.data
}

// 🚪 Fazer logout
export function logout() {
  // Remove os tokens
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')

  // Redireciona para o login
  window.location.href = '/login'
}

// ✅ Verificar se está logado
export function isAuthenticated(): boolean {
  return !!localStorage.getItem('access_token')
}

// 🎫 Pegar token
export function getToken(): string | null {
  return localStorage.getItem('access_token')
}
