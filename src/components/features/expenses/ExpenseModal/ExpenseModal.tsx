'use client'

// 💼 Expense Modal Component

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Flex,
  Text,
} from '@chakra-ui/react'

import {
  AutocompleteInput,
  AutocompleteInputHandles,
  CurrencyInput,
  DateInput,
  Button,
  AutocompleteSuggestion,
  Textarea,
} from '@/components/ui'
import { ExpenseModalRef, useExpenseModal } from './useExpenseModal'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useCreateExpense } from '@/query/createExpense/useCreateExpense'

interface ExpenseModalProps {}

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
})

type ExpenseFormValues = yup.InferType<typeof schema>

export const ExpenseModal = forwardRef<ExpenseModalRef, ExpenseModalProps>(
  function ExpenseModalComponent(_props, ref) {
    const {
      isOpen,
      onClose,
      open,
      suggestionsQuery,
      setSearchTerm,
      setIsInputFocused,
    } = useExpenseModal()

    const autocompleteRef = useRef<AutocompleteInputHandles>(null)
    const selectedSuggestionRef = useRef<AutocompleteSuggestion | null>(null)

    const createExpenseMutation = useCreateExpense({
      onSuccess: () => {
        handleClose()
      },
    })

    const {
      control,
      handleSubmit,
      reset,
      formState: { errors },
    } = useForm<ExpenseFormValues>({
      resolver: yupResolver(schema) as any,
      defaultValues: {
        description: '',
        amount: '',
        date: '',
        notes: '',
      },
    })

    useImperativeHandle(ref, () => ({
      open,
      close: onClose,
    }))

    const suggestions = useMemo(
      () => suggestionsQuery.data ?? [],
      [suggestionsQuery.data]
    )

    function resetForm() {
      reset({ description: '', amount: '', date: '', notes: '' })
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
        description: trimmedDescription,
        amount: Number(values.amount),
        date: values.date,
        notes: trimmedNotes || null,
        subcategoryId: selectedSuggestion?.id ?? null,
        categoryId: selectedSuggestion?.categoryId ?? null,
        customSubcategory:
          selectedSuggestion && selectedSuggestion.id
            ? null
            : trimmedDescription,
      }

      console.log('Expense payload', payload)

      createExpenseMutation.mutate(payload)
    }

    useEffect(() => {
      if (isOpen) {
        requestAnimationFrame(() => {
          autocompleteRef.current?.focus()
        })
      }
    }, [isOpen])

    return (
      <Modal isOpen={isOpen} onClose={handleClose} size="md" isCentered>
        <ModalOverlay bg="scrim" />
        <ModalContent bg="surfaceContainerHigh" mx={4}>
          <ModalHeader color="onSurface">Nova Despesa</ModalHeader>
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <ModalBody>
              <Flex direction="column" gap={0}>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <AutocompleteInput
                      ref={autocompleteRef}
                      label="Despesa"
                      name={field.name}
                      value={field.value ?? ''}
                      onChange={value => {
                        field.onChange(value)
                        setSearchTerm(value)
                        selectedSuggestionRef.current = null
                      }}
                      onFocusChange={focused => setIsInputFocused(focused)}
                      suggestions={suggestions.map(suggestion => ({
                        id: suggestion.id,
                        label: suggestion.name,
                        categoryId: suggestion.category?.id ?? null,
                      }))}
                      onSelectSuggestion={suggestion => {
                        field.onChange(suggestion.label)
                        setSearchTerm(suggestion.label)
                        selectedSuggestionRef.current = suggestion
                      }}
                      selectedSuggestionId={
                        selectedSuggestionRef.current?.id ?? null
                      }
                      isLoading={suggestionsQuery.isLoading}
                      placeholder="Digite ou selecione uma despesa"
                      autoFocus
                      emptyMessage="Nenhuma sugestão encontrada"
                      errorMessage={errors.description?.message}
                    />
                  )}
                />

                <Flex gap={4}>
                  <Controller
                    name="amount"
                    control={control}
                    render={({ field }) => (
                      <CurrencyInput
                        label="Valor"
                        value={field.value ?? ''}
                        onChange={field.onChange}
                        placeholder="0,00"
                        error={errors.amount?.message}
                      />
                    )}
                  />

                  <Controller
                    name="date"
                    control={control}
                    render={({ field }) => (
                      <DateInput
                        label="Data"
                        value={field.value ?? ''}
                        onChange={field.onChange}
                        error={errors.date?.message}
                      />
                    )}
                  />
                </Flex>

                <Controller
                  name="notes"
                  control={control}
                  render={({ field }) => (
                    <Textarea
                      label="Descrição"
                      value={field.value ?? ''}
                      onChange={field.onChange}
                      placeholder="Observações sobre a despesa"
                      error={errors.notes}
                    />
                  )}
                />
              </Flex>
            </ModalBody>
            <ModalFooter gap={3}>
              <Button
                variant="ghost"
                onClick={handleClose}
                type="button"
                isDisabled={createExpenseMutation.isPending}
              >
                Cancelar
              </Button>
              <Button
                variant="primary"
                type="submit"
                isLoading={createExpenseMutation.isPending}
              >
                Salvar
              </Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>
    )
  }
)

ExpenseModal.displayName = 'ExpenseModal'
