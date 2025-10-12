// 🔌 Cliente Admin do Supabase (Server-Side)
// Este cliente tem permissões de ADMIN e IGNORA o RLS
// ⚠️ USAR APENAS NO SERVIDOR (API Routes)

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY! // ← Service Role Key

// Cliente ADMIN - ignora RLS
export const supabaseServer = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})
