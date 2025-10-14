import { Badge, Box, Flex, Progress, Text } from '@chakra-ui/react'
import { SummaryCategory } from '../../SummaryCardClient'
import { AnimatedValue } from '@/components/animated/AnimatedValue'
import { Icon } from '@/components/ui'

interface SummaryTopCategoryItemProps {
  index: number
  category: SummaryCategory
}

export function SummaryTopCategoryItem({
  index,
  category,
}: SummaryTopCategoryItemProps) {
  const isFirst = index === 0
  const progressValue = Math.min(category.percentage * 100, 100)

  return (
    <Flex
      align="center"
      justify="space-between"
      borderRadius="xl"
      px={4}
      py={isFirst ? 4 : 3}
      gap={4}
      bg={
        isFirst
          ? 'rgba(76, 175, 80, 0.18)'
          : index === 1
          ? 'rgba(76, 175, 80, 0.1)'
          : 'rgba(76, 175, 80, 0.05)'
      }
      border={isFirst ? '1px solid rgba(76,175,80,0.45)' : 'none'}
      boxShadow={isFirst ? '0 8px 20px -12px rgba(76,175,80,0.7)' : 'none'}
    >
      <Flex align="center" gap={3} flex={1} minW={0}>
        <Box
          w={isFirst ? 10 : 9}
          h={isFirst ? 10 : 9}
          borderRadius="full"
          bg={
            isFirst
              ? 'linear-gradient(160deg, rgba(76,175,80,0.9), rgba(56,142,60,0.9))'
              : 'rgba(255,255,255,0.08)'
          }
          display="flex"
          alignItems="center"
          justifyContent="center"
          fontSize={isFirst ? 'md' : 'sm'}
          fontWeight="semibold"
          color="white"
          boxShadow={isFirst ? '0 4px 12px rgba(76,175,80,0.6)' : 'none'}
        >
          <Text>{index + 1}</Text>
        </Box>
        <Flex direction="column" minW={0} flex={1}>
          <Text
            fontSize="sm"
            fontWeight={isFirst ? 'semibold' : 'medium'}
            color="white"
            display="flex"
            alignItems="center"
            gap={2}
            whiteSpace="nowrap"
            overflow="hidden"
            textOverflow="ellipsis"
          >
            <AnimatedValue
              valueKey={`${category.id}-icon`}
              mode="popLayout"
              as="span"
            >
              <Icon name={category.icon} size={16} />
            </AnimatedValue>
            <AnimatedValue
              valueKey={`${category.id}-name`}
              mode="popLayout"
              as="span"
            >
              <span>{category.name}</span>
            </AnimatedValue>
          </Text>
          <Text fontSize="xs" color="rgba(255,255,255,0.6)">
            <AnimatedValue
              valueKey={`${category.id}-percentage-${progressValue.toFixed(0)}`}
              mode="popLayout"
              as="span"
            >
              {(progressValue || 0).toFixed(0)}%
            </AnimatedValue>{' '}
            do total
          </Text>
          <Progress
            value={progressValue}
            size="xs"
            mt={2}
            rounded="full"
            bg="rgba(255,255,255,0.08)"
            sx={{
              '& > div': {
                background: isFirst
                  ? 'linear-gradient(90deg, #4caf50, #2e7d32)'
                  : index === 1
                  ? 'linear-gradient(90deg, rgba(76,175,80,0.7), rgba(46,125,50,0.7))'
                  : 'linear-gradient(90deg, rgba(76,175,80,0.4), rgba(46,125,50,0.4))',
              },
            }}
          />
        </Flex>
      </Flex>

      <Flex align="center" gap={2} minW={0}>
        {/* {isFirst && (
          <Badge
            colorScheme="green"
            variant="subtle"
            borderRadius="full"
            px={2}
            py={1}
          >
            Destaque
          </Badge>
        )} */}
        <AnimatedValue
          valueKey={`${category.id}-amount-${category.amount}`}
          mode="popLayout"
          as="span"
        >
          <Text
            fontSize="sm"
            fontWeight="medium"
            whiteSpace="nowrap"
            minW="72px"
            textAlign="right"
          >
            R${' '}
            {category.amount.toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
            })}
          </Text>
        </AnimatedValue>
      </Flex>
    </Flex>
  )
}
