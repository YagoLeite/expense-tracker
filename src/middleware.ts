// 🔒 Middleware - Proteção de Rotas
// Roda NO SERVIDOR antes de qualquer requisição

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Rotas públicas (não precisam de autenticação)
const publicRoutes = ['/login', '/register']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('access_token')?.value

  const isPublicRoute = publicRoutes.includes(pathname)
  const isAuthenticated = !!token

  // Se está logado e tenta acessar rota pública (login/register)
  // Redireciona para home
  if (isAuthenticated && isPublicRoute) {
    return NextResponse.redirect(new URL('/home', request.url))
  }

  // Se NÃO está logado e tenta acessar rota protegida
  // Redireciona para login
  if (!isAuthenticated && !isPublicRoute) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Caso contrário, deixa passar
  return NextResponse.next()
}

// Configuração: em quais rotas o middleware roda
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
