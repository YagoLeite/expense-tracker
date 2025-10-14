'use client'

// 🗑️ Delete Confirm Modal
// Modal genérico de confirmação de delete

import { forwardRef, useImperativeHandle } from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Text,
  Flex,
} from '@chakra-ui/react'
import { Button, Icon } from '@/components/ui'
import { useDeleteConfirmModal } from './useDeleteConfirmModal'

export interface DeleteConfirmModalRef {
  open: (params: {
    itemName: string
    itemType: 'categoria' | 'subcategoria' | 'despesa'
    onConfirm: () => Promise<void> | void
  }) => void
  close: () => void
}

interface DeleteConfirmModalProps {}

export const DeleteConfirmModal = forwardRef<
  DeleteConfirmModalRef,
  DeleteConfirmModalProps
>((props, ref) => {
  const {
    isOpen,
    onClose,
    itemName,
    itemType,
    handleConfirm,
    isDeleting,
    open,
  } = useDeleteConfirmModal()

  // Expõe métodos para o componente pai
  useImperativeHandle(ref, () => ({
    open,
    close: onClose,
  }))

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" isCentered>
      <ModalOverlay bg="scrim" />
      <ModalContent bg="surfaceContainerHigh" mx={4}>
        <ModalHeader color="onSurface" pb={2}>
          Deletar {itemType}?
        </ModalHeader>

        <ModalBody>
          <Flex direction="column" gap={4} align="center">
            {/* Ícone de alerta */}
            <Flex bg="errorContainer" p={4} borderRadius="full" w="fit-content">
              <Icon name="warning" size={32} color="error" />
            </Flex>

            {/* Mensagem */}
            <Flex direction="column" gap={2} align="center">
              <Text
                color="onSurface"
                fontSize="md"
                fontWeight="medium"
                textAlign="center"
              >
                Tem certeza que deseja deletar a {itemType}
              </Text>
              <Text
                color="onSurface"
                fontSize="md"
                fontWeight="bold"
                textAlign="center"
              >
                &quot;{itemName}&quot;?
              </Text>
              <Text
                color="onSurfaceVariant"
                fontSize="sm"
                textAlign="center"
                mt={2}
              >
                Esta ação não pode ser desfeita.
              </Text>
            </Flex>
          </Flex>
        </ModalBody>

        <ModalFooter gap={3}>
          <Button variant="ghost" onClick={onClose} isDisabled={isDeleting}>
            Cancelar
          </Button>
          <Button
            variant="error"
            onClick={handleConfirm}
            isLoading={isDeleting}
          >
            Deletar
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
})

DeleteConfirmModal.displayName = 'DeleteConfirmModal'
