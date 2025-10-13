import { NextRequest, NextResponse } from 'next/server'
import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'
import { CreateCategoryInput } from '@/types/database'

export async function GET() {
  try {
    // Valida autenticação
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    // Busca categorias com subcategorias (RLS vai filtrar automaticamente por auth.uid())
    const { data: categoriesData, error: categoriesError } = await auth.supabase
      .from('categories')
      .select(
        `
        *,
        subcategories (
          id,
          name,
          category_id,
          user_id,
          created_at
        )
      `
      )
      .order('created_at', { ascending: false })

    if (categoriesError) {
      console.error('Erro ao buscar categorias:', categoriesError)
      return NextResponse.json(
        { error: 'Erro ao buscar categorias' },
        { status: 500 }
      )
    }

    return attachAuthCookies(
      NextResponse.json({ categories: categoriesData }, { status: 200 }),
      auth.refreshedSession
    )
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
    // Valida autenticação
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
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

    // INSERT com RLS (auth.uid() automaticamente pega do token)
    const { data: categoryData, error: categoryError } = await auth.supabase
      .from('categories')
      .insert({ name, icon, color, user_id: auth.user.id })
      .select()
      .single()

    if (categoryError) {
      console.error('Erro ao criar categoria:', categoryError)
      return NextResponse.json(
        { error: 'Erro ao criar categoria' },
        { status: 500 }
      )
    }

    return attachAuthCookies(
      NextResponse.json(
        { message: 'Categoria criada com sucesso', category: categoryData },
        { status: 201 }
      ),
      auth.refreshedSession
    )
  } catch (error) {
    console.error('Erro ao criar categoria:', error)
    return NextResponse.json(
      { error: 'Error ao criar categoria' },
      { status: 500 }
    )
  }
}
