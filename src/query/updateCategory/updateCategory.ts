// ✏️ Update Category - Pure Function
// Atualiza uma categoria existente

import { api } from '@/lib/api'

interface UpdateCategoryInput {
  id: string
  name: string
  icon: string
  color: string
}

interface Category {
  id: string
  name: string
  icon: string
  color: string
  user_id: string
  created_at: string
}

interface UpdateCategoryResponse {
  message: string
  category: Category
}

export async function updateCategory({
  id,
  name,
  icon,
  color,
}: UpdateCategoryInput): Promise<Category> {
  const { data } = await api.put<UpdateCategoryResponse>(`/categories/${id}`, {
    name: name.trim(),
    icon: icon.trim(),
    color: color.trim(),
  })
  return data.category
}
