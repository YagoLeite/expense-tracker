import api from '@/lib/api'

export interface GetSummaryParams {
  startDate?: string
  endDate?: string
}

export interface SummaryTopCategoryDTO {
  id: string
  name: string
  icon: string | null
  color: string | null
  amount: number
  percentage: number | null
}

export interface SummaryDTO {
  range: {
    start: string
    end: string
  }
  totals: {
    total: number
  }
  count: number
  avgPerExpense: number | null
  topCategories: SummaryTopCategoryDTO[]
}

export async function getSummary(params: GetSummaryParams = {}) {
  const { data } = await api.get<{ summary: SummaryDTO }>('/expenses/summary', {
    params,
  })

  return data.summary
}
