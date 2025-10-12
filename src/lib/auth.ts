// 🔐 Utilitários de Autenticação
// Funções auxiliares para gerenciar autenticação

// 🚪 Fazer logout
export async function logout() {
  if (typeof window !== 'undefined') {
    // Remove tokens do localStorage
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')

    // Chama API para remover cookies
    await fetch('/api/auth/logout', { method: 'POST' })

    // Redireciona para o login
    window.location.href = '/login'
  }
}
