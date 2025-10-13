'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@chakra-ui/react'
import { updateExpense, UpdateExpenseParams } from './updateExpense'

interface UseUpdateExpenseOptions {
  onSuccess?: () => void
  onError?: (error: unknown) => void
}

export function useUpdateExpense({
  onSuccess,
  onError,
}: UseUpdateExpenseOptions = {}) {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: (params: UpdateExpenseParams) => updateExpense(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] })

      toast({
        title: 'Sucesso!',
        description: 'Despesa atualizada com sucesso',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })

      onSuccess?.()
    },
    onError: error => {
      console.error('Erro ao atualizar despesa:', error)

      toast({
        title: 'Erro',
        description: 'Não foi possível atualizar a despesa',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })

      onError?.(error)
    },
  })
}
