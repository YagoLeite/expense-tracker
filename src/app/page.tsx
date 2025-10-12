// 🔄 Root Page - Redirect para /home
// Server Component

import { redirect } from 'next/navigation'

export default function RootPage() {
  redirect('/home')
}
