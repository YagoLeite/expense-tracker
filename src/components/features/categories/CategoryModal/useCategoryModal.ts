'use client'

// 🎨 Category Modal Logic

import { useDisclosure } from '@chakra-ui/react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useState } from 'react'
import { CATEGORY_ICONS } from '@/constants/categoryIcons'
import { CATEGORY_COLORS } from '@/constants/categoryColors'
import { useCreateCategory } from '@/query/createCategory/useCreateCategory'
import { useToast } from '@/hooks/useToast'
import { useUpdateCategory } from '@/query/updateCategory/useUpdateCategory'

// Schema de validação
const categorySchema = yup.object({
  name: yup
    .string()
    .required('Nome é obrigatório')
    .max(20, 'Nome muito longo (máximo 20 caracteres)'),
  icon: yup.string().required('Ícone é obrigatório'),
  color: yup.string().required('Cor é obrigatória'),
})

type CategoryFormData = {
  name: string
  icon: string
  color: string
}

interface Category {
  id: string
  name: string
  icon: string
  color: string
}

export function useCategoryModal() {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const {
    isOpen: isIconPopoverOpen,
    onOpen: onIconPopoverOpen,
    onClose: onIconPopoverClose,
  } = useDisclosure()
  const { showSuccess, showError } = useToast()

  // Só guarda o ID da categoria sendo editada
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(
    null
  )

  // Estado apenas para busca de ícone
  const [iconSearch, setIconSearch] = useState('')

  // Mutation para criar categoria
  const { mutate: createCategoryMutate, isPending: isCreating } =
    useCreateCategory({
      onSuccess: () => {
        showSuccess({
          title: 'Categoria criada!',
          description: 'Sua categoria foi criada com sucesso.',
        })
        closeModal()
      },
      onError: error => {
        console.error('Erro ao criar categoria:', error)
        showError({
          title: 'Erro ao criar categoria',
          description:
            (error as any)?.response?.data?.error ||
            'Não foi possível criar a categoria. Tente novamente.',
        })
      },
    })

  const { mutate: updateCategoryMutate, isPending: isUpdating } =
    useUpdateCategory({
      onSuccess: () => {
        showSuccess({
          title: 'Categoria atualizada!',
          description: 'Sua categoria foi atualizada com sucesso.',
        })
        closeModal()
      },
      onError: error => {
        console.error('Erro ao atualizar categoria:', error)
        showError({
          title: 'Erro ao atualizar categoria',
          description:
            (error as any)?.response?.data?.error ||
            'Não foi possível atualizar a categoria. Tente novamente.',
        })
      },
    })

  const form = useForm<CategoryFormData>({
    resolver: yupResolver(categorySchema) as any,
    defaultValues: {
      name: '',
      icon: '',
      color: '',
    },
  })

  const isEditMode = !!editingCategoryId

  // Valores atuais do form (única fonte de verdade!)
  const selectedIcon = form.watch('icon')
  const selectedColor = form.watch('color')

  // Filtrar ícones pela busca
  const filteredIcons = CATEGORY_ICONS.filter(icon =>
    icon.toLowerCase().includes(iconSearch.toLowerCase())
  )

  function openModal({ data }: { data?: Category } = {}) {
    if (data) {
      // Modo edição - preenche o form com os dados
      setEditingCategoryId(data.id)
      form.reset({
        name: data.name,
        icon: data.icon,
        color: data.color,
      })
    } else {
      // Modo criação - limpa tudo
      setEditingCategoryId(null)
      form.reset({
        name: '',
        icon: '',
        color: '',
      })
    }
    setIconSearch('')
    onOpen()
  }

  function closeModal() {
    onClose()
    setEditingCategoryId(null)
    setIconSearch('')
    form.reset()
  }

  function handleIconSelect({ icon }: { icon: string }) {
    form.setValue('icon', icon)
    setIconSearch('')
    onIconPopoverClose() // Fecha o popover
  }

  function handleColorSelect({ color }: { color: string }) {
    form.setValue('color', color)
  }

  const onSubmit = form.handleSubmit(
    ({ name, icon, color }: CategoryFormData) => {
      const payload = { name, icon, color }
      if (isEditMode && editingCategoryId) {
        console.log('Editando categoria:', {
          id: editingCategoryId,
          ...payload,
        })
        updateCategoryMutate({ id: editingCategoryId, ...payload })
        // TODO: Implementar mutation de update
      } else {
        // Criar nova categoria
        createCategoryMutate(payload)
      }
    }
  )

  return {
    isOpen,
    isEditMode,
    openModal,
    closeModal,
    register: form.register,
    errors: form.formState.errors,
    onSubmit,
    isCreating,
    isUpdating,
    // Ícone
    selectedIcon,
    iconSearch,
    setIconSearch,
    filteredIcons,
    handleIconSelect,
    isIconPopoverOpen,
    onIconPopoverOpen,
    onIconPopoverClose,

    // Cor
    selectedColor,
    colors: CATEGORY_COLORS,
    handleColorSelect,
  }
}
