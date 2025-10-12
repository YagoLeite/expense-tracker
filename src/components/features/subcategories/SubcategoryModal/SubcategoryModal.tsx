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
  FormControl,
  FormLabel,
  Input,
  FormErrorMessage,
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
  const {
    isOpen,
    onClose,
    isEditMode,
    open,
    register,
    handleSubmit,
    errors,
    isPending,
  } = useSubcategoryModal()

  // Expõe métodos para o componente pai
  useImperativeHandle(ref, () => ({
    open,
    close: onClose,
  }))

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" isCentered>
      <ModalOverlay bg="scrim" />
      <ModalContent bg="surfaceContainerHigh" mx={4}>
        <form onSubmit={handleSubmit}>
          <ModalHeader color="onSurface" pb={2}>
            {isEditMode ? 'Editar Subcategoria' : 'Nova Subcategoria'}
          </ModalHeader>

          <ModalBody>
            <Flex direction="column" gap={4}>
              {/* Campo Nome */}
              <FormControl isInvalid={!!errors.name}>
                <FormLabel color="onSurface">Nome da subcategoria</FormLabel>
                <Input
                  {...register('name', {
                    required: 'Nome é obrigatório',
                    minLength: {
                      value: 2,
                      message: 'Nome deve ter pelo menos 2 caracteres',
                    },
                  })}
                  placeholder="Ex: Restaurante, Supermercado..."
                  bg="surfaceContainerHighest"
                  borderColor="outline"
                  color="onSurface"
                  _placeholder={{ color: 'onSurfaceVariant' }}
                  _hover={{ borderColor: 'primary' }}
                  _focus={{ borderColor: 'primary', boxShadow: 'none' }}
                />
                {errors.name && (
                  <FormErrorMessage>{errors.name.message}</FormErrorMessage>
                )}
              </FormControl>

              {/* Campo category_id (hidden) */}
              <input type="hidden" {...register('category_id')} />
            </Flex>
          </ModalBody>

          <ModalFooter gap={3}>
            <Button variant="ghost" onClick={onClose} isDisabled={isPending}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit" isLoading={isPending}>
              {isEditMode ? 'Salvar' : 'Criar'}
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  )
})

SubcategoryModal.displayName = 'SubcategoryModal'
