// 🌐 API Route: /api/subcategories/:id
// DELETE - Deletar subcategoria

import { NextRequest, NextResponse } from 'next/server'
import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'

// DELETE /api/subcategories/:id - Deletar subcategoria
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

    const { error: updateExpensesError } = await auth.supabase
      .from('expenses')
      .update({
        subcategory_id: null,
        subcategory_custom: 'Categoria Removida',
      })
      .eq('subcategory_id', id)

    if (updateExpensesError) {
      console.error(
        'Erro ao atualizar despesas após remover subcategoria:',
        updateExpensesError
      )
      return NextResponse.json(
        { error: 'Erro ao atualizar despesas após remover subcategoria' },
        { status: 500 }
      )
    }

    // DELETE com RLS (auth.uid() filtra automaticamente)
    const { error: deleteError } = await auth.supabase
      .from('subcategories')
      .delete()
      .eq('id', id)

    if (deleteError) {
      console.error('Erro ao deletar subcategoria:', deleteError)
      return NextResponse.json(
        { error: 'Erro ao deletar subcategoria' },
        { status: 500 }
      )
    }

    return attachAuthCookies(
      NextResponse.json(
        { message: 'Subcategoria deletada com sucesso' },
        { status: 200 }
      ),
      auth.refreshedSession
    )
  } catch (error) {
    console.error('Erro ao deletar subcategoria:', error)
    return NextResponse.json(
      { error: 'Erro ao deletar subcategoria' },
      { status: 500 }
    )
  }
}

// PUT /api/subcategories/:id - Atualizar subcategoria

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { error: 'ID da subcategoria não fornecido' },
        { status: 400 }
      )
    }

    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const body = await request.json()
    const { name, category_id } = body

    const trimmedName = typeof name === 'string' ? name.trim() : ''

    if (!trimmedName) {
      return NextResponse.json({ error: 'Nome é obrigatório' }, { status: 400 })
    }

    if (!category_id) {
      return NextResponse.json(
        { error: 'Categoria é obrigatória' },
        { status: 400 }
      )
    }

    const { error: updateError } = await auth.supabase
      .from('subcategories')
      .update({ name: trimmedName, category_id })
      .eq('id', id)

    if (updateError) {
      console.error('Erro ao atualizar subcategoria:', updateError)
      return NextResponse.json(
        { error: 'Erro ao atualizar subcategoria' },
        { status: 500 }
      )
    }

    return attachAuthCookies(
      NextResponse.json(
        { message: 'Subcategoria atualizada com sucesso' },
        { status: 200 }
      ),
      auth.refreshedSession
    )
  } catch (error) {
    console.error('Erro ao atualizar subcategoria:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar subcategoria' },
      { status: 500 }
    )
  }
}
