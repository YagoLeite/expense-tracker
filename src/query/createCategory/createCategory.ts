// 🆕 Create Category - Pure Function
// Cria uma nova categoria

import { api } from '@/lib/api'

interface CreateCategoryInput {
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

interface CreateCategoryResponse {
  message: string
  category: Category
}

export async function createCategory({
  name,
  icon,
  color,
}: CreateCategoryInput): Promise<Category> {
  const { data } = await api.post<CreateCategoryResponse>('/categories', {
    name: name.trim(),
    icon: icon.trim(),
    color: color.trim(),
  })
  return data.category
}
