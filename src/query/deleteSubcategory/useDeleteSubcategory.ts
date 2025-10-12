// 🪝 Hook: useDeleteSubcategory
// Hook do React Query para deletar subcategoria

'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@chakra-ui/react'
import { deleteSubcategory } from './deleteSubcategory'

interface UseDeleteSubcategoryOptions {
  onSuccess?: () => void
  onError?: (error: any) => void
}

export function useDeleteSubcategory({
  onSuccess,
  onError,
}: UseDeleteSubcategoryOptions = {}) {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: deleteSubcategory,
    onSuccess: () => {
      // Invalida a query de categories (que inclui subcategorias)
      queryClient.invalidateQueries({ queryKey: ['categories'] })

      toast({
        title: 'Sucesso!',
        description: 'Subcategoria deletada com sucesso',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })

      onSuccess?.()
    },
    onError: (error: any) => {
      console.error('Erro ao deletar subcategoria:', error)

      toast({
        title: 'Erro',
        description: 'Não foi possível deletar a subcategoria',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })

      onError?.(error)
    },
  })
}
