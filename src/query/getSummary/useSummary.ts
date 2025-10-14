'use client'

import { useQuery } from '@tanstack/react-query'
import { GetSummaryParams, getSummary } from './getSummary'

export function useSummary(params: GetSummaryParams = {}) {
  return useQuery({
    queryKey: ['summary', params],
    queryFn: () => getSummary(params),
    staleTime: 1000 * 60, // 1 minute
  })
}
