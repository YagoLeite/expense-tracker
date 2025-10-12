// 🏠 Home Page
// Server Component

import { HomePage } from '@/components/page/HomePage/HomePage'
import { getExpensesFromServer } from '@/query/getExpenses/getExpensesFromServer'

export default async function Page() {
  const expenses = await getExpensesFromServer()
  return <HomePage initialExpenses={expenses} />
}
