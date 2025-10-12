// 📝 USE REGISTER - Hook do React Query
// Só pode ser usado em Client Components

'use client'

import { useMutation } from '@tanstack/react-query'
import { register, RegisterResponse } from './register'
import { RegisterInput } from '@/types/database'

interface UseRegisterOptions {
  onSuccess?: (data: RegisterResponse) => void
  onError?: (error: any) => void
}

export function useRegister({ onSuccess, onError }: UseRegisterOptions = {}) {
  return useMutation({
    mutationFn: ({ email, password, first_name, last_name }: RegisterInput) =>
      register({ email, password, first_name, last_name }),
    onSuccess: (data: RegisterResponse) => {
      if (onSuccess) {
        onSuccess(data)
      }
    },
    onError: (error: any) => {
      if (onError) {
        onError(error)
      }
    },
  })
}
