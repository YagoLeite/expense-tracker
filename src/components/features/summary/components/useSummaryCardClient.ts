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

  const isFirstRange = selectedRange.id === rangeOptions[0].id

  const { data, isLoading, isError } = useGetSummary({
    startDate: selectedRange.startDate.toISOString(),
    endDate: selectedRange.endDate.toISOString(),
    initialData: isFirstRange ? (initialSummary as any) : undefined,
  })

  return { setSelectedRange, selectedRange, data, isLoading, isError }
}
