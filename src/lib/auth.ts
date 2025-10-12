// 🔐 Utilitários de Autenticação
// Funções auxiliares para gerenciar autenticação

// 🚪 Fazer logout
export async function logout() {
  // Remove os tokens do localStorage
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')

    // Chama API para remover cookies
    await fetch('/api/auth/logout', { method: 'POST' })

    // Redireciona para o login
    window.location.href = '/login'
  }
}

// ✅ Verificar se está logado
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false
  return !!localStorage.getItem('access_token')
}

// 🎫 Pegar token
export function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('access_token')
}

// 🎫 Pegar refresh token
export function getRefreshToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('refresh_token')
}
