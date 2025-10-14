import api from '@/lib/api'

export async function deleteExpense(expenseId: string) {
  const response = await api.delete(`/expenses`, {
    params: { id: expenseId },
  })

  return response.data
}
