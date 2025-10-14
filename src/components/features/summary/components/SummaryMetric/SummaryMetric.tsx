import { Box, Flex, Text } from '@chakra-ui/react'
import { ReactNode } from 'react'

interface SummaryMetricProps {
  label: string
  helper?: string
  variant?: 'primary' | 'default'
  children: ReactNode
}

export function SummaryMetric({
  label,
  helper,
  variant = 'default',
  children,
}: SummaryMetricProps) {
  const isPrimary = variant === 'primary'

  return (
    <Flex direction="column" gap={1} flex={1}>
      <Text fontSize="xs" color="rgba(255,255,255,0.6)">
        {label}
      </Text>
      <Box fontSize={isPrimary ? '3xl' : 'xl'} fontWeight="semibold">
        {children}
      </Box>
      {helper ? (
        <Text fontSize="xs" color="rgba(255,255,255,0.6)">
          {helper}
        </Text>
      ) : null}
    </Flex>
  )
}
