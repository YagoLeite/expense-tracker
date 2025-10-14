'use client'

import { Box, Button, Flex, Heading, HStack } from '@chakra-ui/react'
import { useMemo, useState } from 'react'
import { SummaryMetrics } from './components/SummaryMetrics'
import { SummaryTopCategories } from './components/SummaryTopCategories'

export type SummaryRangeOption = {
  id: string
  label: string
}

export type SummaryCategory = {
  id: string
  name: string
  icon: string
  amount: number
  percentage: number
}

export type SummarySnapshot = {
  total: number
  count: number
  avg: number
  topCategories: SummaryCategory[]
}

interface SummaryCardClientProps {
  rangeOptions: SummaryRangeOption[]
  summaryByRange: Record<string, SummarySnapshot>
  defaultRangeId: string
}

export function SummaryCardClient({
  rangeOptions,
  summaryByRange,
  defaultRangeId,
}: SummaryCardClientProps) {
  const [selectedRange, setSelectedRange] = useState(defaultRangeId)

  const summary = useMemo(() => {
    return summaryByRange[selectedRange] ?? summaryByRange[defaultRangeId]
  }, [selectedRange, summaryByRange, defaultRangeId])

  return (
    <Box
      position="relative"
      overflow="hidden"
      borderRadius="2xl"
      bg="#111216"
      color="white"
      p={5}
    >
      <Box
        position="absolute"
        inset={0}
        bg="radial-gradient(circle at top right, rgba(76, 175, 80, 0.25), transparent 55%)"
        pointerEvents="none"
      />

      <Flex justify="space-between" align="center" mb={4}>
        <Heading size="sm" fontWeight="semibold">
          Resumo
        </Heading>

        <HStack spacing={2} overflowX="auto" maxW="60%">
          {rangeOptions.map(option => {
            const isActive = selectedRange === option.id
            return (
              <Button
                key={option.id}
                size="xs"
                borderRadius="full"
                variant={isActive ? 'solid' : 'outline'}
                colorScheme="green"
                borderColor={
                  isActive ? 'transparent' : 'rgba(255,255,255,0.25)'
                }
                bg={isActive ? 'green.400' : 'transparent'}
                color={isActive ? '#0a1f0f' : 'rgba(255,255,255,0.8)'}
                onClick={() => setSelectedRange(option.id)}
                px={4}
                _hover={{
                  bg: isActive ? 'green.300' : 'rgba(255,255,255,0.08)',
                }}
              >
                {option.label}
              </Button>
            )
          })}
        </HStack>
      </Flex>

      <Flex direction="column" gap={4}>
        <SummaryMetrics
          totalLabel="Total gasto"
          totalValue={`R$ ${summary.total.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
          })}`}
          secondaryMetrics={[
            {
              label: 'Despesas',
              value: summary.count.toString(),
              helper: 'no período',
            },
            {
              label: 'Ticket médio',
              value: `R$ ${summary.avg.toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
              })}`,
              helper: 'por despesa',
            },
          ]}
        />

        <SummaryTopCategories categories={summary.topCategories} />
      </Flex>
    </Box>
  )
}
