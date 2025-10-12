// 🔄 Update Subcategory
// Função para atualizar subcategoria

import api from '@/lib/api'

interface UpdateSubcategoryInput {
  id: string
  name: string
  category_id: string
}

interface UpdateSubcategoryResponse {
  message: string
}

export async function updateSubcategory({
  id,
  name,
  category_id,
}: UpdateSubcategoryInput) {
  const { data } = await api.put<UpdateSubcategoryResponse>(
    `/subcategories/${id}`,
    {
      name: name.trim(),
      category_id,
    }
  )

  return data
}
