'use client'

// 💼 Expense Modal Component

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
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
import {
  AutocompleteInput,
  AutocompleteInputHandles,
  AutocompleteSuggestion,
} from '@/components/ui'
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
    const autocompleteRef = useRef<AutocompleteInputHandles>(null)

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
      autocompleteRef.current?.blur()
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
          <ModalBody>
            <Flex direction="column" gap={4}>
              <AutocompleteInput
                ref={autocompleteRef}
                label="Subcategoria"
                value={inputValue}
                onChange={handleInputChange}
                onFocusChange={focused => setIsInputFocused(focused)}
                suggestions={suggestions.map(suggestion => ({
                  id: suggestion.id,
                  label: suggestion.name,
                }))}
                onSelectSuggestion={handleSuggestionSelect}
                selectedSuggestionId={selectedSuggestionId}
                isLoading={suggestionsQuery.isLoading}
                placeholder="Digite ou selecione uma subcategoria"
                autoFocus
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
