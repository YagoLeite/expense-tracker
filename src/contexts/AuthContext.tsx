'use client'

// 👤 Auth Context
// Provê dados do usuário globalmente para toda a aplicação

import { createContext, useContext, ReactNode } from 'react'
import { useGetUser } from '@/query/getUser/useGetUser'
import { GetUserResponse } from '@/query/getUser/getUser'

interface AuthContextType {
  user: GetUserResponse['user'] | null
  profile: GetUserResponse['profile'] | null
  isLoading: boolean
  isError: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
  initialData?: GetUserResponse
}

export function AuthProvider({ children, initialData }: AuthProviderProps) {
  const { data, isLoading, isError } = useGetUser({
    initialData,
    enabled: !!initialData || typeof window !== 'undefined',
  })

  const value: AuthContextType = {
    user: data?.user || null,
    profile: data?.profile || null,
    isLoading,
    isError,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Hook para usar o Auth Context
export function useAuth() {
  const context = useContext(AuthContext)

  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
