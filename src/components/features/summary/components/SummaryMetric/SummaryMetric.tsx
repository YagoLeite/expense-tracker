import { Flex, Text } from '@chakra-ui/react'

interface SummaryMetricProps {
  label: string
  value: string
  helper?: string
  variant?: 'primary' | 'default'
}

export function SummaryMetric({
  label,
  value,
  helper,
  variant = 'default',
}: SummaryMetricProps) {
  const isPrimary = variant === 'primary'

  return (
    <Flex direction="column" gap={1} flex={1}>
      <Text fontSize="xs" color="rgba(255,255,255,0.6)">
        {label}
      </Text>
      <Text fontSize={isPrimary ? '3xl' : 'xl'} fontWeight="semibold">
        {value}
      </Text>
      {helper ? (
        <Text fontSize="xs" color="rgba(255,255,255,0.6)">
          {helper}
        </Text>
      ) : null}
    </Flex>
  )
}

