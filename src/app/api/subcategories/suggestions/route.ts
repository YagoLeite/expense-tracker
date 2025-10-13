import { NextRequest, NextResponse } from 'next/server'
import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'

const DEFAULT_LIMIT = 10
const MAX_LIMIT = 25

export async function GET(request: NextRequest) {
  try {
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const search = request.nextUrl.searchParams.get('q')?.trim() ?? ''
    const limitParam = Number(request.nextUrl.searchParams.get('limit'))
    const limit = Number.isFinite(limitParam)
      ? Math.max(1, Math.min(MAX_LIMIT, limitParam))
      : DEFAULT_LIMIT

    // Busca subcategorias do usuário com contagem de usos (despesas)
    // subcategories.expenses(count) retorna um array com objeto { count }
    let query = auth.supabase
      .from('subcategories')
      .select(
        `
          id,
          name,
          category_id,
          categories:categories (
            id,
            name
          ),
          expenses(count)
        `
      )
      .eq('user_id', auth.user.id)

    if (search) {
      const escaped = search.replace(/[%_]/g, match => `\\${match}`)
      query = query.ilike('name', `%${escaped}%`)
    }

    type RawSubcategory = {
      id: string
      name: string
      category_id: string | null
      categories: { id: string; name: string } | null
      expenses: Array<{ count: number }>
    }

    const { data, error } = await query.returns<RawSubcategory[]>()

    if (error) {
      console.error('Erro ao buscar sugestões de subcategorias:', error)
      return NextResponse.json(
        { error: 'Erro ao buscar sugestões de subcategorias' },
        { status: 500 }
      )
    }

    const suggestions = (data ?? []).map(subcategory => {
      const usageCount = subcategory.expenses?.[0]?.count ?? 0

      return {
        id: subcategory.id,
        name: subcategory.name,
        usageCount,
        category: subcategory.categories
          ? {
              id: subcategory.categories.id,
              name: subcategory.categories.name,
            }
          : null,
      }
    })

    const sorted = suggestions.sort((a, b) => {
      if (b.usageCount !== a.usageCount) {
        return b.usageCount - a.usageCount
      }
      return a.name.localeCompare(b.name)
    })

    return attachAuthCookies(
      NextResponse.json(
        { suggestions: sorted.slice(0, limit) },
        { status: 200 }
      ),
      auth.refreshedSession
    )
  } catch (error) {
    console.error(
      'Erro inesperado ao buscar sugestões de subcategorias:',
      error
    )
    return NextResponse.json(
      { error: 'Erro ao buscar sugestões de subcategorias' },
      { status: 500 }
    )
  }
}
