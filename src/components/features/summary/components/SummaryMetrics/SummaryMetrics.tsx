import { Flex, Divider } from '@chakra-ui/react'
import { SummaryMetric } from '../SummaryMetric'
import { AnimatedValue } from '@/components/animated/AnimatedValue'
import { SummarySkeleton } from '../SummarySkeleton'

interface SummaryMetricsProps {
  totalLabel: string
  totalValue: string
  secondaryMetrics: Array<{
    label: string
    value: string
    helper: string
  }>
  isLoading?: boolean
}

export function SummaryMetrics({
  totalLabel,
  totalValue,
  secondaryMetrics,
  isLoading = false,
}: SummaryMetricsProps) {
  return (
    <Flex direction="column" gap={4}>
      <SummaryMetric label={totalLabel} variant="primary">
        <AnimatedValue
          valueKey={isLoading ? 'loading' : totalValue}
          mode="wait"
          as="span"
        >
          {isLoading ? <SummarySkeleton variant="primary" /> : totalValue}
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
              valueKey={
                isLoading
                  ? `loading-${metric.label}`
                  : `${metric.label}-${metric.value}`
              }
              mode="wait"
              as="span"
            >
              {isLoading ? (
                <SummarySkeleton variant="secondary" />
              ) : (
                metric.value
              )}
            </AnimatedValue>
          </SummaryMetric>
        ))}
      </Flex>

      <Divider borderColor="rgba(255,255,255,0.1)" />
    </Flex>
  )
}
