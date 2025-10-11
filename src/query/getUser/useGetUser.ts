// 👤 USE GET USER - Hook do React Query
// Só pode ser usado em Client Components

'use client'

import { useQuery } from '@tanstack/react-query'
import { getUser, GetUserResponse } from './getUser'

export const getUserKey = ['user'] // Query key

interface UseGetUserOptions {
  initialData?: GetUserResponse
  enabled?: boolean
}

export function useGetUser(options?: UseGetUserOptions) {
  return useQuery({
    queryKey: getUserKey,
    queryFn: getUser,
    initialData: options?.initialData,
    enabled: options?.enabled,
  })
}
