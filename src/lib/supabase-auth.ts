// 🔐 Supabase Auth Client
// Cria um cliente Supabase autenticado com o token do usuário

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

/**
 * Cria um cliente Supabase autenticado com o access token
 * Isso permite que as políticas RLS usem auth.uid() corretamente
 */
export function createAuthenticatedClient(accessToken: string) {
  const client = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  })

  return client
}
