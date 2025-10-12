'use client'

// 📋 Category List Logic

import { useRef } from 'react'
import { CategoryModalRef } from '../CategoryModal/CategoryModal'

interface Category {
  id: string
  name: string
  icon: string
  color: string
  subcategories: Array<{ id: string; name: string }>
}

interface UseCategoryListProps {
  initialCategories: Category[]
}

export function useCategoryList({ initialCategories }: UseCategoryListProps) {
  const modalRef = useRef<CategoryModalRef>(null)

  function handleCreate() {
    modalRef.current?.openModal()
  }

  function handleEdit({ category }: { category: Category }) {
    modalRef.current?.openModal({ data: category })
  }

  return {
    categories: initialCategories,
    modalRef,
    handleCreate,
    handleEdit,
  }
}
