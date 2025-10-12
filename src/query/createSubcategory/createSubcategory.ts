// 🏷️ Create Subcategory
// Função para criar subcategoria

import api from '@/lib/api'

interface CreateSubcategoryInput {
  name: string
  category_id: string
}

interface Subcategory {
  id: string
  name: string
  category_id: string
  user_id: string
  created_at: string
}

interface CreateSubcategoryResponse {
  message: string
  subcategory: Subcategory
}

export async function createSubcategory({
  name,
  category_id,
}: CreateSubcategoryInput) {
  const { data } = await api.post<CreateSubcategoryResponse>('/subcategories', {
    name: name.trim(),
    category_id,
  })
  return data.subcategory
}
