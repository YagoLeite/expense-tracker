// 📋 Get Categories From Server
// Função para buscar categorias no servidor (SSR)

import { createAuthenticatedClient } from '@/lib/supabase-auth'
import { getValidToken } from '@/lib/server-auth-helper'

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
    // Pega token válido (faz refresh automático se necessário)
    const token = await getValidToken()

    if (!token) {
      return []
    }

    // Usa Supabase diretamente
    const supabase = createAuthenticatedClient(token)

    const { data: categoriesData, error: categoriesError } = await supabase
      .from('categories')
      .select('*')
      .order('created_at', { ascending: false })

    if (categoriesError) {
      console.error('Erro ao buscar categorias:', categoriesError)
      return []
    }

    return categoriesData || []
  } catch (error) {
    console.error('Erro ao buscar categorias do servidor:', error)
    return []
  }
}
