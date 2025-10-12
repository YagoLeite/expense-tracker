'use client'

// 📋 Use Get Categories Hook
// React Query hook para buscar categorias

import { useQuery } from '@tanstack/react-query'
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

async function fetchCategories(): Promise<Category[]> {
  const { data } = await api.get<GetCategoriesResponse>('/categories')
  return data.categories
}

interface UseGetCategoriesOptions {
  initialData?: any
}

export function useGetCategories({
  initialData,
}: UseGetCategoriesOptions = {}) {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    initialData,
  })
}
