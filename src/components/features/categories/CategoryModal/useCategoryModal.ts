'use client'

// 🎨 Category Modal Logic

import { useDisclosure } from '@chakra-ui/react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useState, useImperativeHandle } from 'react'
import { CATEGORY_ICONS } from '@/constants/categoryIcons'
import { CATEGORY_COLORS } from '@/constants/categoryColors'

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
  const [editData, setEditData] = useState<Category | null>(null)

  // Estados para ícone e cor
  const [selectedIcon, setSelectedIcon] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [iconSearch, setIconSearch] = useState('')

  const form = useForm<CategoryFormData>({
    resolver: yupResolver(categorySchema) as any,
    defaultValues: {
      name: '',
      icon: '',
      color: '',
    },
  })

  const isEditMode = !!editData

  // Filtrar ícones pela busca
  const filteredIcons = CATEGORY_ICONS.filter(icon =>
    icon.toLowerCase().includes(iconSearch.toLowerCase())
  )

  function openModal({ data }: { data?: Category } = {}) {
    if (data) {
      // Modo edição - preenche o form
      setEditData(data)
      setSelectedIcon(data.icon)
      setSelectedColor(data.color)
      form.reset({
        name: data.name,
        icon: data.icon,
        color: data.color,
      })
    } else {
      // Modo criação - limpa o form
      setEditData(null)
      setSelectedIcon('')
      setSelectedColor('')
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
    setEditData(null)
    setSelectedIcon('')
    setSelectedColor('')
    setIconSearch('')
    form.reset()
  }

  function handleIconSelect({ icon }: { icon: string }) {
    setSelectedIcon(icon)
    form.setValue('icon', icon)
    setIconSearch('')
    onIconPopoverClose() // Fecha o popover
  }

  function handleColorSelect({ color }: { color: string }) {
    setSelectedColor(color)
    form.setValue('color', color)
  }

  const onSubmit = form.handleSubmit(
    ({ name, icon, color }: CategoryFormData) => {
      if (isEditMode) {
        console.log('Editando categoria:', {
          id: editData.id,
          name,
          icon,
          color,
        })
        // Depois: mutation de update
      } else {
        console.log('Criando categoria:', { name, icon, color })
        // Depois: mutation de create
      }
      closeModal()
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
