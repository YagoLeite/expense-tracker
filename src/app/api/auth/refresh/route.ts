// 🔄 API: Renovar Token
// POST /api/auth/refresh

import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    // 1. Pegar refresh_token do body OU cookie
    let refresh_token: string | undefined

    try {
      const body = await request.json()
      refresh_token = body.refresh_token
    } catch {
      // Body vazio ou inválido, tenta pegar do cookie
    }

    // Fallback para cookie se não vier no body
    if (!refresh_token) {
      const cookieStore = await cookies()
      refresh_token = cookieStore.get('refresh_token')?.value
    }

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

    // 3. Criar response e atualizar cookies
    const response = NextResponse.json(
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

    // Atualiza cookies com novos tokens
    response.cookies.set('access_token', data.session.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 dias
      path: '/',
    })

    response.cookies.set('refresh_token', data.session.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 dias
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Erro ao renovar token:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
