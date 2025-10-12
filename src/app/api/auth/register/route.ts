// 📝 API: Registro de Usuário
// POST /api/auth/register

import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { RegisterInput } from '@/types/database'

export async function POST(request: NextRequest) {
  try {
    // 1. Pegar dados do body
    const body: RegisterInput = await request.json()
    const { email, password, first_name, last_name } = body

    // 2. Validações básicas
    if (!email || !password || !first_name || !last_name) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Senha deve ter no mínimo 6 caracteres' },
        { status: 400 }
      )
    }

    // 3. Criar usuário no Supabase Auth (usando cliente admin)
    const { data: authData, error: authError } =
      await supabaseServer.auth.admin.createUser({
        email,
        password,
        email_confirm: true, // Auto-confirma o email
      })

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 })
    }

    if (!authData.user) {
      return NextResponse.json(
        { error: 'Erro ao criar usuário' },
        { status: 500 }
      )
    }

    // 4. Criar perfil do usuário na tabela profiles (usando cliente admin)
    const { data: profileData, error: profileError } = await supabaseServer
      .from('profiles')
      .insert({
        id: authData.user.id,
        first_name,
        last_name,
      })
      .select()
      .single()

    if (profileError) {
      console.error('Erro ao criar perfil:', profileError)
      return NextResponse.json(
        { error: 'Erro ao criar perfil do usuário' },
        { status: 500 }
      )
    }

    // 5. Retornar sucesso
    return NextResponse.json(
      {
        message: 'Usuário criado com sucesso!',
        user: {
          id: authData.user.id,
          email: authData.user.email,
        },
        profile: profileData,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Erro no registro:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
