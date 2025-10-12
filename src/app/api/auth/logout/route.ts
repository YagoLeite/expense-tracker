// 🚪 API: Logout
// POST /api/auth/logout

import { NextResponse } from 'next/server'

export async function POST() {
  const response = NextResponse.json(
    { message: 'Logout realizado com sucesso' },
    { status: 200 }
  )

  // Remove os cookies
  response.cookies.delete('access_token')
  response.cookies.delete('refresh_token')

  return response
}
