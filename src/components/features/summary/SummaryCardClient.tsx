'use client'

import { Box, Button, Flex, Heading, HStack } from '@chakra-ui/react'
import { SummaryMetrics } from './components/SummaryMetrics'
import { SummaryTopCategories } from './components/SummaryTopCategories'
import useSummaryCardClient from './components/useSummaryCardClient'

export type SummaryRangeOption = {
  id: string
  label: string
  startDate: Date
  endDate: Date
}

export type SummaryCategory = {
  id: string
  name: string
  icon: string
  amount: number
  percentage: number
}

export type SummarySnapshot = {
  totals: {
    total: number
  }
  count: number
  avg: number
  topCategories: SummaryCategory[]
}

interface SummaryCardClientProps {
  rangeOptions: SummaryRangeOption[]
  initialSummary: SummarySnapshot
}

export function SummaryCardClient({
  rangeOptions,
  initialSummary,
}: SummaryCardClientProps) {
  console.log('tchau')
  const { setSelectedRange, selectedRange, data, isLoading } =
    useSummaryCardClient({
      rangeOptions,
      initialSummary,
    })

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
            const isActive = selectedRange.id === option.id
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
                onClick={() => {
                  setSelectedRange(option)
                }}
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
          totalValue={`R$ ${data?.totals.total.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
          })}`}
          secondaryMetrics={[
            {
              label: 'Despesas',
              value: data?.count?.toString() ?? '0',
              helper: 'no período',
            },
            {
              label: 'Ticket médio',
              value: `R$ ${data?.avgPerExpense?.toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
              })}`,
              helper: 'por despesa',
            },
          ]}
          isLoading={isLoading}
        />

        <SummaryTopCategories
          categories={data?.topCategories ?? []}
          isLoading={isLoading}
        />
      </Flex>
    </Box>
  )
}
