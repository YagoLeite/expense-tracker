'use client'

// 📋 Category List Logic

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
  function handleCreate() {
    console.log('Criar nova categoria')
    // Depois: modalRef.current?.openModal()
  }

  function handleEdit({ category }: { category: Category }) {
    console.log('Editar categoria:', category)
    // Depois: modalRef.current?.openModal({ data: category })
  }

  return {
    categories: initialCategories,
    handleCreate,
    handleEdit,
  }
}
