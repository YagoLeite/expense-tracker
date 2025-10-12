'use client'

// 💼 Expense Modal Component (placeholder)

import { forwardRef, useImperativeHandle, useState } from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Text,
} from '@chakra-ui/react'
import { ExpenseModalRef, useExpenseModal } from './useExpenseModal'

interface ExpenseModalProps {}

export const ExpenseModal = forwardRef<ExpenseModalRef, ExpenseModalProps>(
  function ExpenseModalComponent(props, ref) {
    const { isOpen, onClose, open, suggestionsQuery } = useExpenseModal()

    useImperativeHandle(ref, () => ({
      open,
      close: onClose,
    }))

    return (
      <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
        <ModalOverlay bg="scrim" />
        <ModalContent bg="surfaceContainerHigh">
          <ModalHeader>Nova Despesa</ModalHeader>
          <ModalBody>
            <Text fontSize="sm" color="onSurfaceVariant">
              Loading: {String(suggestionsQuery.isLoading)}
            </Text>
            <Text fontSize="sm" color="onSurfaceVariant">
              Suggestions count: {suggestionsQuery.data?.length ?? 0}
            </Text>
          </ModalBody>
          <ModalFooter>
            <Button onClick={onClose}>Fechar</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    )
  }
)

ExpenseModal.displayName = 'ExpenseModal'
