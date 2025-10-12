'use client'

// 💼 Expense Modal Logic

import { useCallback, useMemo, useState } from 'react'
import { useDisclosure } from '@chakra-ui/react'
import { useSubcategorySuggestions } from '@/query/getSubcategorySuggestions/useSubcategorySuggestions'
import { useDebounce } from '@/hooks/useDebounce'

export interface ExpenseModalRef {
  open: () => void
  close: () => void
}

export function useExpenseModal() {
  const {
    isOpen,
    onOpen: openDisclosure,
    onClose: closeDisclosure,
  } = useDisclosure()
  const [searchTerm, setSearchTerm] = useState('')
  const [isInputFocused, setIsInputFocused] = useState(false)

  const debouncedSearch = useDebounce(searchTerm, 300)

  const hasSearchTerm = debouncedSearch.length > 0

  const suggestionsEnabled = useMemo(() => {
    return isOpen && (isInputFocused || hasSearchTerm)
  }, [isOpen, isInputFocused, hasSearchTerm])

  const suggestionsQuery = useSubcategorySuggestions({
    search: debouncedSearch,
    enabled: suggestionsEnabled,
    limit: 10,
  })

  const open = useCallback(() => {
    openDisclosure()
  }, [openDisclosure])

  const onClose = useCallback(() => {
    closeDisclosure()
    setSearchTerm('')
    setIsInputFocused(false)
  }, [closeDisclosure])

  return {
    isOpen,
    open,
    onClose,
    suggestionsQuery,
    setSearchTerm,
    searchTerm,
    setIsInputFocused,
    isInputFocused,
  }
}
