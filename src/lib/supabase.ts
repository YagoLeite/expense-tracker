// 🔌 Cliente do Supabase
// Este arquivo configura a conexão com o banco de dados

import { createClient } from '@supabase/supabase-js'

// Pega as variáveis de ambiente
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Cria o cliente do Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
