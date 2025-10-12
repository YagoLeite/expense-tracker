'use client'

// 💼 Expense Modal Component

import { forwardRef, useImperativeHandle, useMemo, useState } from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Flex,
  Text,
} from '@chakra-ui/react'
import { AutocompleteInput, AutocompleteSuggestion } from '@/components/ui'
import { ExpenseModalRef, useExpenseModal } from './useExpenseModal'

interface ExpenseModalProps {}

export const ExpenseModal = forwardRef<ExpenseModalRef, ExpenseModalProps>(
  function ExpenseModalComponent(props, ref) {
    const {
      isOpen,
      onClose,
      open,
      suggestionsQuery,
      setSearchTerm,
      setIsInputFocused,
    } = useExpenseModal()

    const [inputValue, setInputValue] = useState('')
    const [selectedSuggestionId, setSelectedSuggestionId] = useState<
      string | null
    >(null)

    useImperativeHandle(ref, () => ({
      open,
      close: onClose,
    }))

    const suggestions = useMemo(
      () => suggestionsQuery.data ?? [],
      [suggestionsQuery.data]
    )

    function handleInputChange(value: string) {
      setInputValue(value)
      setSelectedSuggestionId(null)
      setSearchTerm(value)
    }

    function handleSuggestionSelect(suggestion: AutocompleteSuggestion) {
      setSelectedSuggestionId(suggestion.id)
      setInputValue(suggestion.label)
      setSearchTerm(suggestion.label)
    }

    function handleClose() {
      onClose()
      setInputValue('')
      setSelectedSuggestionId(null)
    }

    return (
      <Modal isOpen={isOpen} onClose={handleClose} size="md" isCentered>
        <ModalOverlay bg="scrim" />
        <ModalContent bg="surfaceContainerHigh" mx={4}>
          <ModalHeader color="onSurface">Nova Despesa</ModalHeader>
          <ModalBody>
            <Flex direction="column" gap={4}>
              <AutocompleteInput
                label="Subcategoria"
                value={inputValue}
                onChange={handleInputChange}
                onFocusChange={focused => setIsInputFocused(focused)}
                suggestions={suggestions.map(suggestion => ({
                  id: suggestion.id,
                  label: suggestion.name,
                  description: suggestion.category
                    ? `Categoria: ${suggestion.category.name}`
                    : undefined,
                  metadata: `Utilizada ${suggestion.usageCount}x`,
                }))}
                onSelectSuggestion={handleSuggestionSelect}
                selectedSuggestionId={selectedSuggestionId}
                isLoading={suggestionsQuery.isLoading}
                placeholder="Digite ou selecione uma subcategoria"
                helperText="Você pode escolher uma subcategoria existente ou criar uma nova."
                emptyMessage="Nenhuma sugestão encontrada"
              />

              {selectedSuggestionId === null && inputValue && (
                <Flex direction="column" gap={1}>
                  <Text fontSize="sm" color="onSurfaceVariant">
                    Nova subcategoria:
                  </Text>
                  <Text fontSize="sm" color="onSurface" fontWeight="medium">
                    {inputValue}
                  </Text>
                </Flex>
              )}
            </Flex>
          </ModalBody>
          <ModalFooter gap={3}>
            <Button variant="ghost" onClick={handleClose}>
              Cancelar
            </Button>
            <Button variant="primary">Salvar</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    )
  }
)

ExpenseModal.displayName = 'ExpenseModal'
