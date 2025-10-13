'use client'

// 💼 Expense Modal Component

import { forwardRef, useImperativeHandle } from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Flex,
} from '@chakra-ui/react'

import {
  AutocompleteInput,
  CurrencyInput,
  DateInput,
  Button,
  Textarea,
} from '@/components/ui'
import { ExpenseModalRef, useExpenseModal } from './useExpenseModal'
import { Controller } from 'react-hook-form'

interface ExpenseModalProps {}

export const ExpenseModal = forwardRef<ExpenseModalRef, ExpenseModalProps>(
  function ExpenseModalComponent(_props, ref) {
    const {
      isOpen,
      onClose,
      open,
      suggestionsQuery,
      setSearchTerm,
      setIsInputFocused,
      handleClose,
      handleSubmit,
      control,
      errors,
      autocompleteRef,
      selectedSuggestionRef,
      createExpenseMutation,
      suggestions,
      handleFormSubmit,
    } = useExpenseModal()

    useImperativeHandle(ref, () => ({
      open,
      close: onClose,
    }))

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
                      suggestions={suggestions?.map(suggestion => ({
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
                      // autoFocus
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
