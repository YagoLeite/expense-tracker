'use client'

// 🏷️ Subcategory Modal Logic

import { useRef } from 'react'
import { useDisclosure } from '@chakra-ui/react'
import { useForm } from 'react-hook-form'
import { useCreateSubcategory } from '@/query/createSubcategory/useCreateSubcategory'
import { useUpdateSubcategory } from '@/query/updateSubcategory/useUpdateSubcategory'

interface SubcategoryFormData {
  name: string
  category_id: string
}

interface Subcategory {
  id: string
  name: string
  category_id: string
}

export function useSubcategoryModal() {
  const { isOpen, onOpen, onClose: closeModal } = useDisclosure()
  const subcategoryIdRef = useRef<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SubcategoryFormData>()

  const { mutateAsync: createSubcategory, isPending: isCreatePending } =
    useCreateSubcategory()
  const { mutateAsync: updateSubcategory, isPending: isUpdatePending } =
    useUpdateSubcategory()

  function open({
    categoryId,
    subcategory,
  }: {
    categoryId: string
    subcategory?: Subcategory
  }) {
    // Se tem subcategory, é edição
    subcategoryIdRef.current = subcategory?.id || null

    // Preenche o form
    reset({
      name: subcategory?.name || '',
      category_id: categoryId,
    })

    onOpen()
  }

  function onClose() {
    reset()
    subcategoryIdRef.current = null
    closeModal()
  }

  async function onSubmit(data: SubcategoryFormData) {
    const payload = {
      name: data.name.trim(),
      category_id: data.category_id,
    }

    try {
      if (subcategoryIdRef.current) {
        await updateSubcategory({
          id: subcategoryIdRef.current,
          ...payload,
        })
      } else {
        await createSubcategory(payload)
      }

      onClose()
    } catch (error) {
      console.error('Erro ao salvar subcategoria:', error)
    }
  }

  return {
    isOpen,
    isEditMode: !!subcategoryIdRef.current,
    subcategoryId: subcategoryIdRef.current,
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isPending: isCreatePending || isUpdatePending,
    open,
    onClose,
  }
}
