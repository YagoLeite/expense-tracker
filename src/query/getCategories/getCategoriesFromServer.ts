// 📋 Get Categories From Server
// Função para buscar categorias no servidor (SSR)

import { cookies } from 'next/headers'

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

export async function getCategoriesFromServer(): Promise<Category[]> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('access_token')?.value

    if (!token) {
      console.error('Token não encontrado')
      return []
    }

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

    const response = await fetch(`${baseUrl}/api/categories`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store', // Sempre busca dados frescos
    })

    if (!response.ok) {
      console.error('Erro ao buscar categorias:', response.statusText)
      return []
    }

    const data: GetCategoriesResponse = await response.json()
    return data.categories
  } catch (error) {
    console.error('Erro ao buscar categorias do servidor:', error)
    return []
  }
}
