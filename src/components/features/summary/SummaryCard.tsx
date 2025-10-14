import { SummaryCardClient, SummarySnapshot } from './SummaryCardClient'

const RANGE_OPTIONS = [
  { id: '7', label: 'Últimos 7 dias' },
  { id: '30', label: 'Últimos 30 dias' },
]

const MOCK_SUMMARIES: Record<string, SummarySnapshot> = {
  '7': {
    total: 628.9999999999999,
    count: 12,
    avg: 52.41666666666666,
    topCategories: [
      {
        id: 'food',
        name: 'Alimentação',
        icon: '🍣',
        amount: 320.5,
        percentage: 0.5097614881729426,
      },
      {
        id: 'transport',
        name: 'Transporte',
        icon: '🚌',
        amount: 190.2,
        percentage: 0.3025710369975976,
      },
      {
        id: 'shopping',
        name: 'Compras',
        icon: '🛍️',
        amount: 118.3,
        percentage: 0.188,
      },
    ],
  },
  '30': {
    total: 2482,
    count: 48,
    avg: 51.708333333333336,
    topCategories: [
      {
        id: 'food',
        name: 'Alimentação',
        icon: '🍣',
        amount: 1280.9,
        percentage: 0.5161472349871176,
      },
      {
        id: 'home',
        name: 'Casa',
        icon: '🏠',
        amount: 780.4,
        percentage: 0.31427236715481226,
      },
      {
        id: 'transport',
        name: 'Transporte',
        icon: '🚌',
        amount: 420.6,
        percentage: 0.16958039785807017,
      },
    ],
  },
}

export function SummaryCard() {
  return (
    <SummaryCardClient
      rangeOptions={RANGE_OPTIONS}
      summaryByRange={MOCK_SUMMARIES}
      defaultRangeId={RANGE_OPTIONS[0].id}
    />
  )
}
