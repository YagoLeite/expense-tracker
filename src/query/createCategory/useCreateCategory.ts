'use client'

// 🆕 Use Create Category Hook
// React Query mutation hook para criar categoria

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCategory } from './createCategory'

interface UseCreateCategoryOptions {
  onSuccess?: () => void
  onError?: (error: any) => void
}

export function useCreateCategory({
  onSuccess,
  onError,
}: UseCreateCategoryOptions = {}) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      // Invalida cache de categorias para refetch
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      onSuccess?.()
    },
    onError: error => {
      console.error('Erro ao criar categoria:', error)
      onError?.(error)
    },
  })
}
