// 🔒 Middleware - Proteção de Rotas
// Roda NO SERVIDOR antes de qualquer requisição

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Rotas públicas (não precisam de autenticação)
const publicRoutes = ['/login', '/register']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const access_token = request.cookies.get('access_token')?.value
  const refresh_token = request.cookies.get('refresh_token')?.value

  const isPublicRoute = publicRoutes.includes(pathname)

  // Se tem access_token e tenta acessar rota pública
  // Redireciona para home
  if (access_token && isPublicRoute) {
    return NextResponse.redirect(new URL('/home', request.url))
  }

  // Se NÃO tem access_token mas tem refresh_token
  // Tenta fazer refresh antes de redirecionar
  if (!access_token && refresh_token && !isPublicRoute) {
    try {
      const refreshResponse = await fetch(
        `${new URL(request.url).origin}/api/auth/refresh`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Cookie: `refresh_token=${refresh_token}`,
          },
        }
      )

      if (refreshResponse.ok) {
        const refreshData = await refreshResponse.json()
        const response = NextResponse.next()

        // Atualiza cookies na response
        response.cookies.set('access_token', refreshData.session.access_token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 7, // 7 dias
          path: '/',
        })

        response.cookies.set(
          'refresh_token',
          refreshData.session.refresh_token,
          {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 30, // 30 dias
            path: '/',
          }
        )

        return response
      }
    } catch (error) {
      // Refresh falhou, continua para redirecionar para login
    }
  }

  // Se NÃO tem access_token nem refresh_token, e tenta acessar rota protegida
  // Redireciona para login
  if (!access_token && !isPublicRoute) {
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
