// 🔐 USE LOGIN - Hook do React Query
// Só pode ser usado em Client Components

'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { login, LoginResponse } from './login'
import { LoginInput } from '@/types/database'
import { getUserKey } from '../getUser/useGetUser'

interface UseLoginOptions {
  onSuccess?: (data: LoginResponse) => void
  onError?: (error: any) => void
}

export function useLogin({ onSuccess, onError }: UseLoginOptions = {}) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ email, password }: LoginInput) => login({ email, password }),
    onSuccess: (data: LoginResponse) => {
      // Atualiza o cache do getUser com os dados do login
      queryClient.setQueryData(getUserKey, {
        user: data.user,
        profile: data.profile,
      })

      // Chama callback customizado se foi passado
      if (onSuccess) {
        onSuccess(data)
      }
    },
    onError: (error: any) => {
      // Chama callback customizado se foi passado
      if (onError) {
        onError(error)
      }
    },
  })
}
