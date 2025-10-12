'use client'

// 📋 Category List Logic

import { useRef } from 'react'
import { CategoryModalRef } from '../CategoryModal/CategoryModal'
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
  const modalRef = useRef<CategoryModalRef>(null)

  const {
    data: categories,
    isLoading,
    isError,
  } = useGetCategories({
    initialData: initialCategories,
  })

  function handleCreate() {
    modalRef.current?.openModal()
  }

  function handleEdit({ category }: { category: Category }) {
    modalRef.current?.openModal({ data: category })
  }

  return {
    categories: categories || [],
    isLoading,
    isError,
    modalRef,
    handleCreate,
    handleEdit,
  }
}
