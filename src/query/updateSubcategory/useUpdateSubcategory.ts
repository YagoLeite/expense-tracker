// 🪝 Hook: useUpdateSubcategory
// Hook do React Query para atualizar subcategoria

'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@chakra-ui/react'
import { updateSubcategory } from './updateSubcategory'

interface UseUpdateSubcategoryOptions {
  onSuccess?: () => void
  onError?: (error: any) => void
}

export function useUpdateSubcategory({
  onSuccess,
  onError,
}: UseUpdateSubcategoryOptions = {}) {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: updateSubcategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })

      toast({
        title: 'Sucesso!',
        description: 'Subcategoria atualizada com sucesso',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })

      onSuccess?.()
    },
    onError: error => {
      console.error('Erro ao atualizar subcategoria:', error)

      toast({
        title: 'Erro',
        description: 'Não foi possível atualizar a subcategoria',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })

      onError?.(error)
    },
  })
}
