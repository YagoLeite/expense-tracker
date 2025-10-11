// 🔄 API: Renovar Token
// POST /api/auth/refresh

import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    // 1. Pegar o refresh_token do body
    const body = await request.json()
    const { refresh_token } = body

    if (!refresh_token) {
      return NextResponse.json(
        { error: 'Refresh token não fornecido' },
        { status: 400 }
      )
    }

    // 2. Renovar a sessão usando o refresh_token
    const { data, error } = await supabase.auth.refreshSession({
      refresh_token,
    })

    if (error || !data.session) {
      return NextResponse.json(
        { error: 'Refresh token inválido ou expirado' },
        { status: 401 }
      )
    }

    // 3. Retornar nova sessão com tokens renovados
    return NextResponse.json(
      {
        message: 'Token renovado com sucesso!',
        session: {
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
          expires_at: data.session.expires_at,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Erro ao renovar token:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
