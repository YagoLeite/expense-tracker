'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@chakra-ui/react'
import { createExpense, CreateExpenseParams } from './createExpense'

interface UseCreateExpenseOptions {
  onSuccess?: () => void
  onError?: (error: unknown) => void
}

export function useCreateExpense({
  onSuccess,
  onError,
}: UseCreateExpenseOptions = {}) {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: createExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] })

      toast({
        title: 'Sucesso!',
        description: 'Despesa criada com sucesso',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })

      onSuccess?.()
    },
    onError: error => {
      console.error('Erro ao criar despesa:', error)

      toast({
        title: 'Erro',
        description: 'Não foi possível criar a despesa',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })

      onError?.(error)
    },
  })
}
