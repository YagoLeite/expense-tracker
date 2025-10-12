'use client'

// 📋 Category List Logic

import { useRef } from 'react'
import { CategoryModalRef } from '../CategoryModal/CategoryModal'
import { SubcategoryModalRef } from '@/components/features/subcategories/SubcategoryModal/SubcategoryModal'
import { useGetCategories } from '@/query/getCategories/useGetCategories'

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

  const {
    data: categories,
    isLoading,
    isError,
  } = useGetCategories({
    initialData: initialCategories,
  })

  function handleCreateCategory() {
    categoryModalRef.current?.openModal()
  }

  function handleEditCategory({ category }: { category: Category }) {
    categoryModalRef.current?.openModal({ data: category })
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

  return {
    categories: categories || [],
    isLoading,
    isError,
    categoryModalRef,
    subcategoryModalRef,
    handleCreateCategory,
    handleEditCategory,
    handleAddSubcategory,
    handleEditSubcategory,
  }
}
