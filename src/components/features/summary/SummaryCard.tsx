import { subDays } from 'date-fns'
import { SummaryCardClient, SummarySnapshot } from './SummaryCardClient'
import { getSummaryFromServer } from '@/query/getSummary/getSummaryFromServer'

const RANGE_OPTIONS = [
  {
    id: '7',
    label: 'Últimos 7 dias',
    startDate: subDays(new Date(), 7),
    endDate: new Date(),
  },
  {
    id: '30',
    label: 'Últimos 30 dias',
    startDate: subDays(new Date(), 30),
    endDate: new Date(),
  },
]

export async function SummaryCard() {
  console.log('oi oi')
  const summary = await getSummaryFromServer({
    startDate: subDays(new Date(), 7).toISOString(),
    endDate: new Date().toISOString(),
  })
  return (
    <SummaryCardClient
      rangeOptions={RANGE_OPTIONS}
      initialSummary={summary as any}
    />
  )
}
