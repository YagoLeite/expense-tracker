// 🔐 API: Login de Usuário
// POST /api/auth/login

import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { LoginInput } from '@/types/database'

export async function POST(request: NextRequest) {
  try {
    // 1. Pegar dados do body
    const body: LoginInput = await request.json()
    const { email, password } = body

    // 2. Validações básicas
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email e senha são obrigatórios' },
        { status: 400 }
      )
    }

    // 3. Tentar fazer login no Supabase Auth
    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      })

    if (authError) {
      return NextResponse.json(
        { error: 'Email ou senha incorretos' },
        { status: 401 }
      )
    }

    if (!authData.user || !authData.session) {
      return NextResponse.json(
        { error: 'Erro ao fazer login' },
        { status: 500 }
      )
    }

    // 4. Buscar perfil do usuário na tabela profiles
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authData.user.id)
      .single()

    if (profileError) {
      console.error('Erro ao buscar perfil:', profileError)
      // Não vamos retornar erro, só aviso
    }

    // 5. Criar response com cookies
    const response = NextResponse.json(
      {
        message: 'Login realizado com sucesso!',
        user: {
          id: authData.user.id,
          email: authData.user.email,
        },
        profile: profileData,
        session: {
          access_token: authData.session.access_token,
          refresh_token: authData.session.refresh_token,
          expires_at: authData.session.expires_at,
        },
      },
      { status: 200 }
    )

    // Seta os cookies no response (servidor → cliente)
    // httpOnly: true para cookies (SSR pode ler)
    // Cliente usa localStorage (axios headers)
    response.cookies.set('access_token', authData.session.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 dias
      path: '/',
    })

    response.cookies.set('refresh_token', authData.session.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 dias
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Erro no login:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
