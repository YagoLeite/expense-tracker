// 🌐 API Route: /api/subcategories
// POST - Criar subcategoria

import { NextResponse } from 'next/server'
import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'

export async function POST(request: Request) {
  try {
    // Valida autenticação (tudo em uma linha!)
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const body = await request.json()
    const { name, category_id } = body

    if (!name) {
      return NextResponse.json({ error: 'Nome é obrigatório' }, { status: 400 })
    }

    if (!category_id) {
      return NextResponse.json(
        { error: 'Categoria é obrigatória' },
        { status: 400 }
      )
    }

    const { data: subcategoryData, error: subcategoryError } =
      await auth.supabase
        .from('subcategories')
        .insert({ name, category_id, user_id: auth.user.id })
        .select()
        .single()

    if (subcategoryError) {
      console.error('Erro ao criar subcategoria:', subcategoryError)
      return NextResponse.json(
        { error: 'Erro ao criar subcategoria' },
        { status: 500 }
      )
    }

    if (!subcategoryData) {
      return NextResponse.json(
        { error: 'Erro ao criar subcategoria' },
        { status: 500 }
      )
    }

    return attachAuthCookies(
      NextResponse.json(
        {
          message: 'Subcategoria criada com sucesso',
          subcategory: subcategoryData,
        },
        { status: 201 }
      ),
      auth.refreshedSession
    )
  } catch (error) {
    console.error('Erro ao criar subcategoria:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
