// 🪝 Hook: useCreateSubcategory
// Hook do React Query para criar subcategoria

'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@chakra-ui/react'
import { createSubcategory } from './createSubcategory'

interface UseCreateSubcategoryOptions {
  onSuccess?: () => void
  onError?: (error: any) => void
}

export function useCreateSubcategory({
  onSuccess,
  onError,
}: UseCreateSubcategoryOptions = {}) {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: createSubcategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })

      toast({
        title: 'Sucesso!',
        description: 'Subcategoria criada com sucesso',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })

      onSuccess?.()
    },
    onError: (error: any) => {
      console.error('Erro ao criar subcategoria:', error)

      toast({
        title: 'Erro',
        description: 'Não foi possível criar a subcategoria',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })

      onError?.(error)
    },
  })
}
