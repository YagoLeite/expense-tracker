'use client'

import { Box, Skeleton } from '@chakra-ui/react'

interface SummarySkeletonProps {
  variant?: 'primary' | 'secondary'
}

export function SummarySkeleton({
  variant = 'secondary',
}: SummarySkeletonProps) {
  if (variant === 'primary') {
    return (
      <Skeleton
        height="32px"
        width="120px"
        borderRadius="md"
        startColor="rgba(255,255,255,0.1)"
        endColor="rgba(255,255,255,0.05)"
      />
    )
  }

  return (
    <Skeleton
      height="24px"
      width="80px"
      borderRadius="md"
      startColor="rgba(255,255,255,0.1)"
      endColor="rgba(255,255,255,0.05)"
    />
  )
}
