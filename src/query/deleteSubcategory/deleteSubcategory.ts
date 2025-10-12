// 🗑️ Delete Subcategory
// Função para deletar subcategoria

import api from '@/lib/api'

interface DeleteSubcategoryResponse {
  message: string
}

export async function deleteSubcategory(subcategoryId: string) {
  const { data } = await api.delete<DeleteSubcategoryResponse>(
    `/subcategories/${subcategoryId}`
  )
  return data
}
