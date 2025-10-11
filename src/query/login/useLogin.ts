// 🔐 USE LOGIN - Hook do React Query
// Só pode ser usado em Client Components

'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { login, LoginResponse } from './login'
import { LoginInput } from '@/types/database'
import { getUserKey } from '../getUser/useGetUser'

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: LoginInput) => login(data),
    onSuccess: (data: LoginResponse) => {
      // Atualiza o cache do getUser com os dados do login
      queryClient.setQueryData(getUserKey, {
        user: data.user,
        profile: data.profile,
      })

      // Ou simplesmente invalida para refetch
      // queryClient.invalidateQueries({ queryKey: getUserKey })
    },
  })
}
