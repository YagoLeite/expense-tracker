'use client'

// 🏷️ Subcategory Modal Component
// Client Component - Modal para criar/editar subcategorias

import { forwardRef, useImperativeHandle } from 'react'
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
import { Button } from '@/components/ui'
import { useSubcategoryModal } from './useSubcategoryModal'

export interface SubcategoryModalRef {
  open: (params: { categoryId: string; subcategory?: any }) => void
  close: () => void
}

interface SubcategoryModalProps {}

export const SubcategoryModal = forwardRef<
  SubcategoryModalRef,
  SubcategoryModalProps
>((props, ref) => {
  const { isOpen, onClose, isEditMode, open } = useSubcategoryModal()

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
          {isEditMode ? 'Editar Subcategoria' : 'Nova Subcategoria'}
        </ModalHeader>

        <ModalBody>
          <Flex direction="column" gap={4}>
            <Text color="onSurfaceVariant" fontSize="sm">
              TODO: Form de subcategoria (só nome)
            </Text>
          </Flex>
        </ModalBody>

        <ModalFooter gap={3}>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary">{isEditMode ? 'Salvar' : 'Criar'}</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
})

SubcategoryModal.displayName = 'SubcategoryModal'
