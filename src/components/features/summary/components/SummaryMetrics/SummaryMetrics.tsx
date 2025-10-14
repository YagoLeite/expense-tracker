import { Flex, Divider } from '@chakra-ui/react'
import { SummaryMetric } from '../SummaryMetric'

interface SummaryMetricsProps {
  totalLabel: string
  totalValue: string
  secondaryMetrics: Array<{
    label: string
    value: string
    helper: string
  }>
}

export function SummaryMetrics({
  totalLabel,
  totalValue,
  secondaryMetrics,
}: SummaryMetricsProps) {
  return (
    <Flex direction="column" gap={4}>
      <SummaryMetric label={totalLabel} value={totalValue} variant="primary" />

      <Flex gap={4}>
        {secondaryMetrics.map(metric => (
          <SummaryMetric
            key={metric.label}
            label={metric.label}
            value={metric.value}
            helper={metric.helper}
          />
        ))}
      </Flex>

      <Divider borderColor="rgba(255,255,255,0.1)" />
    </Flex>
  )
}
