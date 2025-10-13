'use client'

// 💼 Expense Modal Logic

import { useCallback, useMemo, useRef, useState } from 'react'
import { useDisclosure } from '@chakra-ui/react'
import { useSubcategorySuggestions } from '@/query/getSubcategorySuggestions/useSubcategorySuggestions'
import { useDebounce } from '@/hooks/useDebounce'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useCreateExpense } from '@/query/createExpense/useCreateExpense'
import {
  AutocompleteInputHandles,
  AutocompleteSuggestion,
} from '@/components/ui/autocomplete/AutocompleteInput'
import { ExpenseWithRelations } from '@/types/expenses'
import { useUpdateExpense } from '@/query/updateExpense/useUpdateExpense'

export interface ExpenseModalRef {
  open: ({ data }: { data: ExpenseWithRelations | null }) => void
  close: () => void
}

const schema = yup.object({
  description: yup
    .string()
    .trim()
    .min(1, 'Informe a despesa')
    .required('Despesa é obrigatória'),
  amount: yup
    .string()
    .required('Valor é obrigatório')
    .test('valid-amount', 'Informe um valor válido', value => {
      if (!value) return false
      const parsed = Number(value)
      return Number.isFinite(parsed) && parsed > 0
    }),
  date: yup.string().required('Data é obrigatória'),
  notes: yup.string().trim().max(500, 'Máximo de 500 caracteres').optional(),
  id: yup.string().optional(),
})

type ExpenseFormValues = yup.InferType<typeof schema>

export function useExpenseModal() {
  const {
    isOpen,
    onOpen: openDisclosure,
    onClose: closeDisclosure,
  } = useDisclosure()
  const [searchTerm, setSearchTerm] = useState('')
  const [isInputFocused, setIsInputFocused] = useState(false)

  const autocompleteRef = useRef<AutocompleteInputHandles>(null)
  const selectedSuggestionRef = useRef<AutocompleteSuggestion | null>(null)

  const updateExpenseMutation = useUpdateExpense({
    onSuccess: () => {
      handleClose()
    },
  })

  const createExpenseMutation = useCreateExpense({
    onSuccess: () => {
      handleClose()
    },
  })

  const {
    control,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<ExpenseFormValues>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      description: '',
      amount: '',
      date: '',
      notes: '',
      id: '',
    },
  })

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

  const suggestions = useMemo(
    () => suggestionsQuery.data ?? [],
    [suggestionsQuery.data]
  )

  function resetForm() {
    reset({ description: '', amount: '', date: '', notes: '', id: '' })
    selectedSuggestionRef.current = null
  }

  function handleClose() {
    onClose()
    resetForm()
    autocompleteRef.current?.blur()
  }

  const handleFormSubmit: SubmitHandler<ExpenseFormValues> = values => {
    const selectedSuggestion = selectedSuggestionRef.current
    const trimmedNotes = values.notes?.trim()
    const trimmedDescription = values.description.trim()

    const payload = {
      description: trimmedNotes || '',
      amount: Number(values.amount),
      date: values.date,
      notes: trimmedNotes || null,
      subcategoryId: selectedSuggestion?.id ?? null,
      categoryId: selectedSuggestion?.categoryId ?? null,
      customSubcategory:
        selectedSuggestion && selectedSuggestion.id ? null : trimmedDescription,
      id: values.id ?? '',
    }

    if (values.id) {
      updateExpenseMutation.mutate(payload)
    } else {
      createExpenseMutation.mutate(payload)
    }
  }

  const open = ({ data }: { data: ExpenseWithRelations | null }) => {
    if (data) {
      reset({
        description: data?.subcategories?.name ?? '',
        amount: data?.amount?.toString(),
        date: data?.date,
        notes: data?.description ?? '',
        id: data?.id ?? '',
      })
      selectedSuggestionRef.current = {
        id: data?.subcategories?.id ?? '',
        categoryId: data?.categories?.id ?? '',
        label: data?.subcategories?.name ?? '',
      }
    }
    openDisclosure()
  }

  const onClose = () => {
    closeDisclosure()
    setSearchTerm('')
    setIsInputFocused(false)
    resetForm()
  }

  return {
    isOpen,
    open,
    onClose,
    suggestionsQuery,
    setSearchTerm,
    searchTerm,
    setIsInputFocused,
    isInputFocused,
    handleClose,
    handleSubmit,
    control,
    errors,
    autocompleteRef,
    selectedSuggestionRef,
    createExpenseMutation,
    handleFormSubmit,
    suggestions,
  }
}
