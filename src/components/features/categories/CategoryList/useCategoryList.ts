'use client'

// 📋 Category List Logic

import { useRef } from 'react'
import { CategoryModalRef } from '../CategoryModal/CategoryModal'
import { SubcategoryModalRef } from '@/components/features/subcategories/SubcategoryModal/SubcategoryModal'
import { DeleteConfirmModalRef } from '@/components/ui'
import { useGetCategories } from '@/query/getCategories/useGetCategories'
import { useDeleteSubcategory } from '@/query/deleteSubcategory/useDeleteSubcategory'
import { useDeleteCategory } from '@/query/deleteCategory/useDeleteCategory'

interface Category {
  id: string
  name: string
  icon: string
  color: string
  user_id: string
  created_at: string
}

interface UseCategoryListProps {
  initialCategories: Category[]
}

export function useCategoryList({ initialCategories }: UseCategoryListProps) {
  const categoryModalRef = useRef<CategoryModalRef>(null)
  const subcategoryModalRef = useRef<SubcategoryModalRef>(null)
  const deleteModalRef = useRef<DeleteConfirmModalRef>(null)

  const {
    data: categories,
    isLoading,
    isError,
  } = useGetCategories({
    initialData: initialCategories,
  })

  const { mutateAsync: deleteCategoryMutation } = useDeleteCategory()
  const { mutateAsync: deleteSubcategoryMutation } = useDeleteSubcategory()

  function handleCreateCategory() {
    categoryModalRef.current?.openModal()
  }

  function handleEditCategory({ category }: { category: Category }) {
    categoryModalRef.current?.openModal({ data: category })
  }

  function handleDeleteCategory({ category }: { category: Category }) {
    deleteModalRef.current?.open({
      itemName: category.name,
      itemType: 'categoria',
      onConfirm: async () => {
        await deleteCategoryMutation(category.id)
      },
    })
  }

  function handleAddSubcategory({ categoryId }: { categoryId: string }) {
    subcategoryModalRef.current?.open({ categoryId })
  }

  function handleEditSubcategory({ subcategory }: { subcategory: any }) {
    subcategoryModalRef.current?.open({
      categoryId: subcategory.category_id,
      subcategory,
    })
  }

  function handleDeleteSubcategory({ subcategory }: { subcategory: any }) {
    deleteModalRef.current?.open({
      itemName: subcategory.name,
      itemType: 'subcategoria',
      onConfirm: async () => {
        await deleteSubcategoryMutation(subcategory.id)
      },
    })
  }

  return {
    categories: categories || [],
    isLoading,
    isError,
    categoryModalRef,
    subcategoryModalRef,
    deleteModalRef,
    handleCreateCategory,
    handleEditCategory,
    handleDeleteCategory,
    handleAddSubcategory,
    handleEditSubcategory,
    handleDeleteSubcategory,
  }
}
