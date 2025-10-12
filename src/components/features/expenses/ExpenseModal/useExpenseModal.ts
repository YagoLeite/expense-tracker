'use client'

// 💼 Expense Modal Logic

import { useDisclosure } from '@chakra-ui/react'
import { useSubcategorySuggestions } from '@/query/getSubcategorySuggestions/useSubcategorySuggestions'

export interface ExpenseModalRef {
  open: () => void
  close: () => void
}

export function useExpenseModal() {
  const { isOpen, onOpen, onClose } = useDisclosure()

  const suggestionsQuery = useSubcategorySuggestions({
    enabled: isOpen,
    limit: 10,
  })

  return {
    isOpen,
    onOpen,
    onClose,
    open: onOpen,
    suggestionsQuery,
  }
}
