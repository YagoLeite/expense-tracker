import api from '@/lib/api'

export interface GetSummaryParams {
  startDate?: string
  endDate?: string
  initialData?: SummaryDTO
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

export async function getSummary({
  startDate,
  endDate,
}: GetSummaryParams = {}) {
  const searchParams = new URLSearchParams()
  const BASE_URL = '/expenses/summary'

  if (startDate) {
    searchParams.set('startDate', startDate)
  }
  if (endDate) {
    searchParams.set('endDate', endDate)
  }

  const url = `${BASE_URL}?${searchParams.toString()}`

  const { data } = await api.get<{ summary: SummaryDTO }>(url)

  return data.summary
}
