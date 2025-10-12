// 🌐 Get Subcategory Suggestions (Client)

import api from '@/lib/api'

export interface SubcategorySuggestion {
  id: string
  name: string
  usageCount: number
  category: {
    id: string
    name: string
  } | null
}

interface GetSubcategorySuggestionsParams {
  search?: string
  limit?: number
}

interface GetSubcategorySuggestionsResponse {
  suggestions: SubcategorySuggestion[]
}

export async function getSubcategorySuggestions({
  search,
  limit,
}: GetSubcategorySuggestionsParams = {}): Promise<SubcategorySuggestion[]> {
  const params = new URLSearchParams()
  if (search) {
    params.set('q', search)
  }
  if (limit) {
    params.set('limit', String(limit))
  }

  const url = `/subcategories/suggestions${
    params.toString() ? `?${params.toString()}` : ''
  }`
  const { data } = await api.get<GetSubcategorySuggestionsResponse>(url)
  return data.suggestions
}
