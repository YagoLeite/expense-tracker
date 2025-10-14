import { Flex, Divider } from '@chakra-ui/react'
import { SummaryMetric } from '../SummaryMetric'
import { AnimatedValue } from '@/components/animated/AnimatedValue'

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
      <SummaryMetric label={totalLabel} variant="primary">
        <AnimatedValue valueKey={totalValue} mode="popLayout" as="span">
          {totalValue}
        </AnimatedValue>
      </SummaryMetric>

      <Flex gap={4}>
        {secondaryMetrics.map(metric => (
          <SummaryMetric
            key={metric.label}
            label={metric.label}
            helper={metric.helper}
          >
            <AnimatedValue
              valueKey={`${metric.label}-${metric.value}`}
              mode="popLayout"
              as="span"
            >
              {metric.value}
            </AnimatedValue>
          </SummaryMetric>
        ))}
      </Flex>

      <Divider borderColor="rgba(255,255,255,0.1)" />
    </Flex>
  )
}
