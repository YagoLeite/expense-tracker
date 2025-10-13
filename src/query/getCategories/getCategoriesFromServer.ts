// 📋 Get Categories From Server
// Função para buscar categorias no servidor (SSR)

import { cookies, headers } from 'next/headers'

interface Subcategory {
  id: string
  name: string
  category_id: string
  user_id: string
  created_at: string
}

interface Category {
  id: string
  name: string
  icon: string
  color: string
  user_id: string
  created_at: string
  subcategories: Subcategory[]
}

export async function getCategoriesFromServer(): Promise<Category[]> {
  try {
    const cookieStore = await cookies()
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join('; ')

    const baseFromEnv = process.env.NEXT_PUBLIC_APP_URL
    const headersList = await headers()
    const host = headersList.get('host') ?? 'localhost:3000'
    const protocol = baseFromEnv?.startsWith('https')
      ? 'https'
      : process.env.NODE_ENV === 'production'
      ? 'https'
      : 'http'

    const baseUrl = baseFromEnv ?? `${protocol}://${host}`
    const requestUrl = new URL('/api/categories', baseUrl).toString()

    const response = await fetch(requestUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      },
      cache: 'no-store',
    })

    if (!response.ok) {
      if (response.status !== 401) {
        console.error('[SSR] Erro ao buscar categorias:', await response.text())
      }
      return []
    }

    const data = (await response.json()) as { categories: Category[] }

    return data.categories ?? []
  } catch (error) {
    console.error('Erro ao buscar categorias do servidor:', error)
    return []
  }
}
