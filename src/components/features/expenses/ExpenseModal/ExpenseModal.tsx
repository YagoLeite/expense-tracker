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
} from '@/components/ui'
import { ExpenseModalRef, useExpenseModal } from './useExpenseModal'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

interface ExpenseModalProps {}

interface ExpenseFormValues {
  description: string
  amount: string
  date: string
}

const schema = yup.object({
  description: yup
    .string()
    .trim()
    .min(1, 'Informe a despesa')
    .required('Despesa é obrigatória'),
  amount: yup
    .string()
    .matches(/^[0-9]+$/, 'Informe um valor válido')
    .required('Valor é obrigatório'),
  date: yup.string().required('Data é obrigatória'),
})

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

    const {
      control,
      handleSubmit,
      reset,
      formState: { errors },
      watch,
    } = useForm<ExpenseFormValues>({
      resolver: yupResolver(schema),
      defaultValues: {
        description: '',
        amount: '',
        date: '',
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
      reset({ description: '', amount: '', date: '' })
    }

    function handleClose() {
      onClose()
      resetForm()
      autocompleteRef.current?.blur()
    }

    function handleFormSubmit(values: ExpenseFormValues) {
      const payload = {
        description: values.description.trim(),
        amount: values.amount,
        date: values.date,
        subcategoryId: null,
      }

      console.log('Expense payload', payload)

      handleClose()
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
                      }}
                      onFocusChange={focused => setIsInputFocused(focused)}
                      suggestions={suggestions.map(suggestion => ({
                        id: suggestion.id,
                        label: suggestion.name,
                      }))}
                      onSelectSuggestion={suggestion => {
                        field.onChange(suggestion.label)
                        setSearchTerm(suggestion.label)
                      }}
                      selectedSuggestionId={null}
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

                {watch('description') && (
                  <Flex direction="column" gap={1}>
                    <Text fontSize="sm" color="onSurfaceVariant">
                      Nova despesa:
                    </Text>
                    <Text fontSize="sm" color="onSurface" fontWeight="medium">
                      {watch('description')}
                    </Text>
                  </Flex>
                )}
              </Flex>
            </ModalBody>
            <ModalFooter gap={3}>
              <Button variant="ghost" onClick={handleClose} type="button">
                Cancelar
              </Button>
              <Button variant="primary" type="submit">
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
