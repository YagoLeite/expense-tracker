// 📝 TIPOS TYPESCRIPT
// Aqui definimos a "forma" dos nossos dados
// Isso ajuda a evitar erros e deixa o código mais seguro

export interface Expense {
  id: string                    // Identificador único
  description: string           // Descrição da despesa (ex: "Almoço")
  amount: number               // Valor em reais
  category: string             // Categoria (ex: "Alimentação")
  date: string                 // Data da despesa (formato ISO)
  createdAt: string           // Quando foi criada
}

// Tipo para criar uma nova despesa (sem id e createdAt, pois o backend gera)
export type CreateExpenseInput = Omit<Expense, 'id' | 'createdAt'>

// Tipo para atualizar uma despesa (todos os campos são opcionais)
export type UpdateExpenseInput = Partial<CreateExpenseInput>

