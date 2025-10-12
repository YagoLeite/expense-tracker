'use client'

// 💼 Expense Modal Trigger

import { useRef } from 'react'
import { Button } from '@/components/ui'
import { ExpenseModal } from './ExpenseModal'
import { ExpenseModalRef } from './useExpenseModal'

export function ExpenseModalTrigger() {
  const modalRef = useRef<ExpenseModalRef>(null)

  function handleOpen() {
    modalRef.current?.open()
  }

  return (
    <>
      <Button variant="primary" size="lg" fullWidth onClick={handleOpen}>
        ➕ Nova Despesa
      </Button>
      <ExpenseModal ref={modalRef} />
    </>
  )
}
