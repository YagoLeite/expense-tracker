// 🔐 Utilitários de Autenticação
// Funções auxiliares para gerenciar autenticação

// 🚪 Fazer logout
export async function logout() {
  if (typeof window !== 'undefined') {
    // Chama API para remover cookies
    await fetch('/api/auth/logout', { method: 'POST' })

    // Redireciona para o login
    window.location.href = '/login'
  }
}
