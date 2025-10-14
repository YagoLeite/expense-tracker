import { ExpensePage } from '@/components/page/ExpensePage/ExpensePage'
import { getExpensesFromServer } from '@/query/getExpenses/getExpensesFromServer'

export default async function ExpensesPage() {
  const expenses = await getExpensesFromServer()
  return <ExpensePage initialExpenses={expenses} />
}
