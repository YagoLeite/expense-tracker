// 📝 REGISTER - Criar nova conta
// Função pura que pode ser usada no Server OU Client

import api from '@/lib/api'
import { RegisterInput } from '@/types/database'

export interface RegisterResponse {
  message: string
  user: {
    id: string
    email: string
  }
  profile: {
    id: string
    first_name: string
    last_name: string
  }
}

export async function register({
  email,
  password,
  first_name,
  last_name,
}: RegisterInput): Promise<RegisterResponse> {
  const response = await api.post<RegisterResponse>('/auth/register', {
    email,
    password,
    first_name,
    last_name,
  })

  return response.data
}
