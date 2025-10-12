// 👤 API: Buscar Dados do Usuário Logado
// GET /api/auth/user

import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    // 1. Pegar token do header (client via axios) OU cookie (SSR)
    const authHeader = request.headers.get('authorization')
    const cookieStore = await cookies()
    const cookieToken = cookieStore.get('access_token')?.value

    const token = authHeader?.replace('Bearer ', '') || cookieToken

    if (!token) {
      return NextResponse.json(
        { error: 'Token não fornecido' },
        { status: 401 }
      )
    }

    // 2. Verificar o token com o Supabase
    const { data: userData, error: userError } = await supabase.auth.getUser(
      token
    )

    if (userError || !userData.user) {
      return NextResponse.json(
        { error: 'Token inválido ou expirado' },
        { status: 401 }
      )
    }

    // 3. Buscar perfil do usuário
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userData.user.id)
      .single()

    if (profileError) {
      console.error('Erro ao buscar perfil:', profileError)
      console.error('User ID:', userData.user.id)
      // Continua sem o perfil (pode não existir para usuários antigos)
    }

    // 4. Retornar dados do usuário
    return NextResponse.json(
      {
        user: {
          id: userData.user.id,
          email: userData.user.email,
        },
        profile: profileData,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Erro ao verificar usuário:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
