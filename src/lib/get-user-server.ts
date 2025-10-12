// 👤 GET USER - Server Side
// Busca dados do usuário diretamente do Supabase NO SERVIDOR
// Usa cookies ao invés de localStorage

import { cookies } from 'next/headers'
import { supabaseServer } from './supabase-server'
import { GetUserResponse } from '@/query/getUser/getUser'

export async function getUserFromServer(): Promise<GetUserResponse | null> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('access_token')?.value

    if (!token) {
      return null
    }

    // Verifica o token e pega o usuário
    const { data: userData, error: userError } =
      await supabaseServer.auth.getUser(token)

    if (userError || !userData.user) {
      return null
    }

    // Busca o profile
    const { data: profileData, error: profileError } = await supabaseServer
      .from('profiles')
      .select('*')
      .eq('id', userData.user.id)
      .single()

    if (profileError || !profileData) {
      return null
    }

    return {
      user: {
        id: userData.user.id,
        email: userData.user.email!,
      },
      profile: profileData,
    }
  } catch (error) {
    console.error('Erro ao buscar usuário no servidor:', error)
    return null
  }
}
