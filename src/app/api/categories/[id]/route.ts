import { NextRequest, NextResponse } from 'next/server'
import { createAuthenticatedClient } from '@/lib/supabase-auth'
import { cookies } from 'next/headers'

// PUT /api/categories/:id - Atualizar categoria
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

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

    // Cria client autenticado com o token
    const supabase = createAuthenticatedClient(token)

    const { data: userData, error: userError } = await supabase.auth.getUser()

    if (userError || !userData.user) {
      return NextResponse.json(
        { error: 'Token inválido ou expirado' },
        { status: 401 }
      )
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
    const { data: categoryData, error: categoryError } = await supabase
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

    return NextResponse.json(
      { message: 'Categoria atualizada com sucesso', category: categoryData },
      { status: 200 }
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

    // Cria client autenticado com o token
    const supabase = createAuthenticatedClient(token)

    const { data: userData, error: userError } = await supabase.auth.getUser()

    if (userError || !userData.user) {
      return NextResponse.json(
        { error: 'Token inválido ou expirado' },
        { status: 401 }
      )
    }

    // DELETE com RLS (auth.uid() filtra automaticamente)
    const { error: deleteError } = await supabase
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

    return NextResponse.json(
      { message: 'Categoria deletada com sucesso' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Erro ao deletar categoria:', error)
    return NextResponse.json(
      { error: 'Erro ao deletar categoria' },
      { status: 500 }
    )
  }
}
