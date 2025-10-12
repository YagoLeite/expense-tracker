// 🔐 API Auth Helper
// Helper para validar autenticação nas API routes

import { cookies } from 'next/headers'
import { createAuthenticatedClient } from './supabase-auth'
import type { SupabaseClient } from '@supabase/supabase-js'

interface AuthResult {
  success: true
  user: {
    id: string
    email: string
  }
  supabase: SupabaseClient
}

interface AuthError {
  success: false
  error: string
  status: 401
}

/**
 * Valida autenticação nas API routes
 * Retorna o usuário autenticado e o cliente Supabase configurado
 */
export async function validateAuth(): Promise<AuthResult | AuthError> {
  try {
    // 1. Pega token do cookie
    const cookieStore = await cookies()
    const token = cookieStore.get('access_token')?.value

    if (!token) {
      return {
        success: false,
        error: 'Token não fornecido',
        status: 401,
      }
    }

    // 2. Cria cliente autenticado
    const supabase = createAuthenticatedClient(token)

    // 3. Valida o token e pega dados do usuário
    const { data: userData, error: userError } = await supabase.auth.getUser()

    if (userError || !userData.user) {
      return {
        success: false,
        error: 'Token inválido ou expirado',
        status: 401,
      }
    }

    // 4. Retorna usuário autenticado e cliente configurado
    return {
      success: true,
      user: {
        id: userData.user.id,
        email: userData.user.email || '',
      },
      supabase,
    }
  } catch (error) {
    console.error('Erro ao validar autenticação:', error)
    return {
      success: false,
      error: 'Erro interno do servidor',
      status: 401,
    }
  }
}
