// 📋 Get Categories - Pure Function
// Busca todas as categorias do usuário logado

import { api } from '@/lib/api'

interface Category {
  id: string
  name: string
  icon: string
  color: string
  user_id: string
  created_at: string
}

interface GetCategoriesResponse {
  categories: Category[]
}

export async function getCategories(): Promise<Category[]> {
  const { data } = await api.get<GetCategoriesResponse>('/categories')
  return data.categories
}
