// 👤 GET USER - Buscar dados do usuário logado
// Função pura que pode ser usada no Server OU Client

import api from '@/lib/api'

export interface GetUserResponse {
  user: {
    id: string
    email: string
  }
  profile: {
    id: string
    first_name: string
    last_name: string
    created_at: string
    updated_at: string
  }
}

export async function getUser(): Promise<GetUserResponse> {
  const response = await api.get<GetUserResponse>('/auth/user')
  return response.data
}
