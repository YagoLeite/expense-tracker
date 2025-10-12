'use client'

// ✏️ Use Update Category Hook
// React Query mutation hook para atualizar categoria

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateCategory } from './updateCategory'

interface UseUpdateCategoryOptions {
  onSuccess?: () => void
  onError?: (error: any) => void
}

export function useUpdateCategory({
  onSuccess,
  onError,
}: UseUpdateCategoryOptions = {}) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateCategory,
    onSuccess: () => {
      // Invalida cache de categorias para refetch
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      onSuccess?.()
    },
    onError: error => {
      console.error('Erro ao atualizar categoria:', error)
      onError?.(error)
    },
  })
}
