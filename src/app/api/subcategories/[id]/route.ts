// 🌐 API Route: /api/subcategories/:id
// DELETE - Deletar subcategoria

import { NextRequest, NextResponse } from 'next/server'
import { validateAuth } from '@/lib/api-auth-helper'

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

    return NextResponse.json(
      { message: 'Subcategoria deletada com sucesso' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Erro ao deletar subcategoria:', error)
    return NextResponse.json(
      { error: 'Erro ao deletar subcategoria' },
      { status: 500 }
    )
  }
}
