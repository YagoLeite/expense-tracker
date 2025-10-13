import { NextRequest, NextResponse } from 'next/server'
import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'

// PUT /api/categories/:id - Atualizar categoria
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Valida autenticação
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const body = await request.json()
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
      return NextResponse.json({ error: 'Cor é obrigatória' }, { status: 400 })
    }

    // UPDATE com RLS (auth.uid() filtra automaticamente)
    const { data: categoryData, error: categoryError } = await auth.supabase
      .from('categories')
      .update({ name, icon, color })
      .eq('id', id)
      .select()
      .single()

    if (categoryError) {
      console.error('Erro ao atualizar categoria:', categoryError)
      return NextResponse.json(
        { error: 'Erro ao atualizar categoria' },
        { status: 500 }
      )
    }

    if (!categoryData) {
      return NextResponse.json(
        { error: 'Categoria não encontrada' },
        { status: 404 }
      )
    }

    return attachAuthCookies(
      NextResponse.json(
        { message: 'Categoria atualizada com sucesso', category: categoryData },
        { status: 200 }
      ),
      auth.refreshedSession
    )
  } catch (error) {
    console.error('Erro ao atualizar categoria:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar categoria' },
      { status: 500 }
    )
  }
}

// DELETE /api/categories/:id - Deletar categoria
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Valida autenticação
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    // Primeiro, deleta subcategorias relacionadas
    const { error: subDeleteError } = await auth.supabase
      .from('subcategories')
      .delete()
      .eq('category_id', id)

    if (subDeleteError) {
      console.error(
        'Erro ao deletar subcategorias da categoria:',
        subDeleteError
      )
      return NextResponse.json(
        { error: 'Erro ao deletar subcategorias da categoria' },
        { status: 500 }
      )
    }

    // DELETE da categoria (RLS filtra automaticamente)
    const { error: deleteError } = await auth.supabase
      .from('categories')
      .delete()
      .eq('id', id)

    if (deleteError) {
      console.error('Erro ao deletar categoria:', deleteError)
      return NextResponse.json(
        { error: 'Erro ao deletar categoria' },
        { status: 500 }
      )
    }

    return attachAuthCookies(
      NextResponse.json(
        { message: 'Categoria deletada com sucesso' },
        { status: 200 }
      ),
      auth.refreshedSession
    )
  } catch (error) {
    console.error('Erro ao deletar categoria:', error)
    return NextResponse.json(
      { error: 'Erro ao deletar categoria' },
      { status: 500 }
    )
  }
}
