// 👤 API: Buscar Dados do Usuário Logado
// GET /api/auth/user

import { NextResponse } from 'next/server'
import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'

export async function GET() {
  try {
    // Valida autenticação
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    // Buscar perfil do usuário
    const { data: profileData, error: profileError } = await auth.supabase
      .from('profiles')
      .select('*')
      .eq('id', auth.user.id)
      .single()

    if (profileError) {
      console.error('Erro ao buscar perfil:', profileError)
      console.error('User ID:', auth.user.id)
      // Continua sem o perfil (pode não existir para usuários antigos)
    }

    // Retornar dados do usuário
    const response = attachAuthCookies(
      NextResponse.json(
        {
          user: {
            id: auth.user.id,
            email: auth.user.email,
          },
          profile: profileData,
        },
        { status: 200 }
      ),
      auth.refreshedSession
    )

    return response
  } catch (error) {
    console.error('Erro ao verificar usuário:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
