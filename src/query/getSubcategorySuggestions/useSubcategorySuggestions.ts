// 🪝 Hook: useSubcategorySuggestions

'use client'

import { useQuery } from '@tanstack/react-query'
import {
  getSubcategorySuggestions,
  SubcategorySuggestion,
} from './getSubcategorySuggestions'

interface UseSubcategorySuggestionsParams {
  search?: string
  limit?: number
  enabled?: boolean
}

export function useSubcategorySuggestions({
  search,
  limit,
  enabled = true,
}: UseSubcategorySuggestionsParams = {}) {
  return useQuery<SubcategorySuggestion[]>({
    queryKey: ['subcategory-suggestions', search, limit],
    queryFn: () => getSubcategorySuggestions({ search, limit }),
    enabled,
  })
}
