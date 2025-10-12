// 🪝 Hook: useDeleteCategory
// Hook do React Query para deletar categoria

'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@chakra-ui/react'
import { deleteCategory } from './deleteCategory'

interface UseDeleteCategoryOptions {
  onSuccess?: () => void
  onError?: (error: any) => void
}

export function useDeleteCategory({
  onSuccess,
  onError,
}: UseDeleteCategoryOptions = {}) {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      // Invalida a query de categories (que inclui subcategorias)
      queryClient.invalidateQueries({ queryKey: ['categories'] })

      toast({
        title: 'Sucesso!',
        description: 'Categoria deletada com sucesso',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })

      onSuccess?.()
    },
    onError: (error: any) => {
      console.error('Erro ao deletar categoria:', error)

      toast({
        title: 'Erro',
        description: 'Não foi possível deletar a categoria',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })

      onError?.(error)
    },
  })
}
