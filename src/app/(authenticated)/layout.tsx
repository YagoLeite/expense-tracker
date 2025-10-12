// 🔒 Layout Autenticado
// Server Component - Busca dados do usuário NO SERVIDOR

import { AuthProvider } from '@/contexts/AuthContext'
import { getUserFromServer } from '@/lib/get-user-server'

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Busca dados do usuário NO SERVIDOR! 🚀
  const userData = await getUserFromServer()

  // Passa como initialData para o AuthProvider
  return <AuthProvider initialData={userData}>{children}</AuthProvider>
}
