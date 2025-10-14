'use client'
import { useGetSummary } from '@/query/getSummary/useGetSummary'
import { useState } from 'react'
import { SummaryRangeOption, SummarySnapshot } from '../SummaryCardClient'

interface UseSummaryCardClientProps {
  rangeOptions: SummaryRangeOption[]
  initialSummary: SummarySnapshot
}

export default function useSummaryCardClient({
  rangeOptions,
  initialSummary,
}: UseSummaryCardClientProps) {
  const [selectedRange, setSelectedRange] = useState(rangeOptions[0])

  const { data, isLoading, isError } = useGetSummary({
    startDate: selectedRange.startDate.toISOString(),
    endDate: selectedRange.endDate.toISOString(),
    initialData: initialSummary as any,
  })

  return { setSelectedRange, selectedRange, data, isLoading, isError }
}
