'use client'

import { useQuery } from '@tanstack/react-query'
import { GetSummaryParams, getSummary, SummaryDTO } from './getSummary'

export function useGetSummary({
  startDate,
  endDate,
  initialData,
}: GetSummaryParams = {}) {
  console.log(startDate, endDate)
  return useQuery<SummaryDTO>({
    queryKey: ['summary', startDate, endDate],
    queryFn: () => getSummary({ startDate, endDate }),
    // staleTime: 1000 * 60, // 1 minute
    initialData,
  })
}
