'use client'

// 🎯 Action Popover Component
// Popover reutilizável com ações de Editar e Deletar

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  Flex,
  Text,
} from '@chakra-ui/react'
import { Icon } from '@/components/ui'
import { useActionPopover } from './useActionPopover'

interface ActionPopoverProps {
  onEdit: () => void
  onDelete: () => void
  triggerIcon?: string
}

export function ActionPopover({
  onEdit,
  onDelete,
  triggerIcon = 'more_vert',
}: ActionPopoverProps) {
  const { isOpen, onOpen, onClose, handleEdit, handleDelete } =
    useActionPopover({
      onEdit,
      onDelete,
    })

  return (
    <Popover
      isOpen={isOpen}
      onOpen={onOpen}
      onClose={onClose}
      placement="bottom-end"
    >
      <PopoverTrigger>
        <Flex
          as="button"
          p={2}
          borderRadius="md"
          _hover={{ bg: 'surfaceContainerHighest' }}
          onClick={e => e.stopPropagation()}
        >
          <Icon name={triggerIcon} size={20} color="onSurfaceVariant" />
        </Flex>
      </PopoverTrigger>
      <PopoverContent
        bg="surfaceContainerHigh"
        borderColor="outline"
        maxW="200px"
        w="200px"
      >
        <PopoverBody p={2}>
          <Flex direction="column" gap={1}>
            {/* Item Editar */}
            <Flex
              as="button"
              onClick={handleEdit}
              p={3}
              borderRadius="md"
              align="center"
              gap={3}
              _hover={{ bg: 'surfaceContainerHighest' }}
              transition="background 0.2s"
            >
              <Icon name="edit" size={20} color="onSurface" />
              <Text fontSize="sm" color="onSurface" fontWeight="medium">
                Editar
              </Text>
            </Flex>

            {/* Item Deletar */}
            <Flex
              as="button"
              onClick={handleDelete}
              p={3}
              borderRadius="md"
              align="center"
              gap={3}
              _hover={{ bg: 'errorContainer' }}
              transition="background 0.2s"
            >
              <Icon name="delete" size={20} color="error" />
              <Text fontSize="sm" color="error" fontWeight="medium">
                Deletar
              </Text>
            </Flex>
          </Flex>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  )
}
