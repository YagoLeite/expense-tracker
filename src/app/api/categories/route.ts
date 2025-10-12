import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { CreateCategoryInput } from '@/types/database'
import { cookies } from 'next/headers'

export async function GET(request: NextRequest) {
  try {
    // Aceita token do header (client via axios) OU cookie (SSR)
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
    const { data: userData, error: userError } = await supabase.auth.getUser(
      token
    )
    if (userError || !userData.user) {
      return NextResponse.json(
        { error: 'Token inválido ou expirado' },
        { status: 401 }
      )
    }
    const { data: categoriesData, error: categoriesError } = await supabase
      .from('categories')
      .select('*')
      .eq('user_id', userData.user.id)
    if (categoriesError) {
      console.error('Erro ao buscar categorias:', categoriesError)
      return NextResponse.json(
        { error: 'Error ao buscar categorias' },
        { status: 500 }
      )
    }
    return NextResponse.json({ categories: categoriesData }, { status: 200 })
  } catch (error) {
    console.error('Erro ao buscar categorias:', error)
    return NextResponse.json(
      { error: 'Error ao buscar categorias' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // Aceita token do header (client via axios) OU cookie (SSR)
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
    const { data: userData, error: userError } = await supabase.auth.getUser(
      token
    )
    if (userError || !userData.user) {
      return NextResponse.json(
        { error: 'Token inválido ou expirado' },
        { status: 401 }
      )
    }

    const body: CreateCategoryInput = await request.json()
    const { name, icon, color } = body

    if (!name) {
      return NextResponse.json({ error: 'Nome é obrigatório' }, { status: 400 })
    }
    if (!icon) {
      return NextResponse.json(
        { error: 'Ícone é obrigatório' },
        { status: 400 }
      )
    }
    if (!color) {
      return NextResponse.json({ error: 'Cor é obrigatório' }, { status: 400 })
    }

    console.log('Tentando criar categoria para user_id:', userData.user.id)
    console.log('Payload:', { name, icon, color })

    const { data: categoryData, error: categoryError } = await supabase
      .from('categories')
      .insert({ name, icon, color, user_id: userData.user.id })
      .select()
      .single()

    if (categoryError) {
      console.error('Erro ao criar categoria:', categoryError)
      console.error('User ID:', userData.user.id)
      return NextResponse.json(
        { error: 'Error ao criar categoria' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { message: 'Categoria criada com sucesso', category: categoryData },
      { status: 201 }
    )
  } catch (error) {
    console.error('Erro ao criar categoria:', error)
    return NextResponse.json(
      { error: 'Error ao criar categoria' },
      { status: 500 }
    )
  }
}
