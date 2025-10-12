// 🗑️ Delete Category
// Função para deletar categoria

import api from '@/lib/api'

interface DeleteCategoryResponse {
  message: string
}

export async function deleteCategory(categoryId: string) {
  const { data } = await api.delete<DeleteCategoryResponse>(
    `/categories/${categoryId}`
  )
  return data
}
