// 🔌 Cliente do Supabase
// Este arquivo configura a conexão com o banco de dados

import { createClient } from '@supabase/supabase-js'

function getEnv(name: string) {
  const value = process.env[name]
  if (!value) {
    throw new Error(`A variável de ambiente ${name} não está configurada.`)
  }
  return value
}

// Preferir variáveis públicas (para uso no client) e aceitar fallback server-side
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL ?? null
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.SUPABASE_ANON_KEY ??
  null

if (!supabaseUrl) {
  throw new Error(
    'supabaseUrl é obrigatório. Defina NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_URL nas variáveis de ambiente.'
  )
}

if (!supabaseAnonKey) {
  throw new Error(
    'supabaseAnonKey é obrigatório. Defina NEXT_PUBLIC_SUPABASE_ANON_KEY ou SUPABASE_ANON_KEY nas variáveis de ambiente.'
  )
}

// Cria o cliente do Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
