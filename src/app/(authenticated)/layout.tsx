// 🔒 Layout Autenticado
// Server Component - Envolve páginas autenticadas

import { AuthProvider } from '@/contexts/AuthContext'

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Middleware já verificou autenticação
  // Só precisa envolver com o AuthProvider
  return <AuthProvider>{children}</AuthProvider>
}
