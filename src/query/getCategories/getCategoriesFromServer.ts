// 📋 Get Categories From Server
// Função para buscar categorias no servidor (SSR)

import { cookies } from 'next/headers'
import { createAuthenticatedClient } from '@/lib/supabase-auth'

interface Category {
  id: string
  name: string
  icon: string
  color: string
  user_id: string
  created_at: string
}

export async function getCategoriesFromServer(): Promise<Category[]> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('access_token')?.value

    if (!token) {
      console.error('[SSR] Token não encontrado no cookie')
      return []
    }

    console.log('[SSR] Token encontrado, buscando categorias...')

    // Usa Supabase diretamente (não faz fetch HTTP)
    const supabase = createAuthenticatedClient(token)

    const { data: categoriesData, error: categoriesError } = await supabase
      .from('categories')
      .select('*')
      .order('created_at', { ascending: false })

    if (categoriesError) {
      console.error('[SSR] Erro ao buscar categorias:', categoriesError)
      return []
    }

    console.log('[SSR] Categorias encontradas:', categoriesData?.length || 0)

    return categoriesData || []
  } catch (error) {
    console.error('[SSR] Erro ao buscar categorias do servidor:', error)
    return []
  }
}
