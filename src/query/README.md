# 🔄 Query Pattern - Next.js + React Query

Arquitetura que aproveita o melhor dos dois mundos:

- ✅ **SSR** com Server Components do Next.js
- ✅ **Cache inteligente** com React Query no cliente

---

## 📁 Estrutura

```
query/
├── getUser/
│   ├── getUser.ts       → Função pura (Server + Client)
│   └── useGetUser.ts    → Hook React Query (Client only)
├── login/
│   ├── login.ts
│   └── useLogin.ts
└── README.md
```

---

## 🎯 Como Funciona

### 1️⃣ Função Pura (`getUser.ts`)

```typescript
// ✅ Pode ser usado em QUALQUER lugar
export async function getUser() {
  const response = await api.get('/auth/me')
  return response.data
}
```

### 2️⃣ Hook React Query (`useGetUser.ts`)

```typescript
// ❌ Só Client Components
'use client'

export function useGetUser(options) {
  return useQuery({
    queryKey: ['user'],
    queryFn: getUser, // Usa a função pura!
    initialData: options?.initialData,
  })
}
```

---

## 🚀 Uso: Server + Client (Melhor Padrão)

### Server Component (SSR)

```typescript
// app/dashboard/page.tsx
import { getUser } from '@/query/getUser/getUser'
import UserProfile from './UserProfile'

export default async function DashboardPage() {
  // Roda no servidor! SSR!
  const userData = await getUser()

  return (
    <div>
      <h1>Dashboard</h1>
      {/* Passa como initialData pro cliente */}
      <UserProfile initialData={userData} />
    </div>
  )
}
```

### Client Component (React Query)

```typescript
// app/dashboard/UserProfile.tsx
'use client'

import { useGetUser, GetUserResponse } from '@/query/getUser/useGetUser'

interface Props {
  initialData: GetUserResponse
}

export default function UserProfile({ initialData }: Props) {
  // Usa initialData + gerencia cache/refetch
  const { data, isLoading, refetch } = useGetUser({ initialData })

  if (isLoading) return <div>Carregando...</div>

  return (
    <div>
      <h2>{data.profile.first_name}</h2>
      <button onClick={() => refetch()}>Atualizar</button>
    </div>
  )
}
```

**Vantagens:**

- ✅ **SSR** - Dados já vêm do servidor (SEO, performance)
- ✅ **Cache** - React Query gerencia automaticamente
- ✅ **Revalidação** - Pode refetch quando quiser
- ✅ **Otimista** - Pode usar optimistic updates

---

## 💰 Exemplo: Mutations

### Arquivo `login.ts`

```typescript
export async function login(data: LoginInput) {
  const response = await api.post('/auth/login', data)
  // Salva tokens...
  return response.data
}
```

### Hook `useLogin.ts`

```typescript
'use client'

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: login,
    onSuccess: () => {
      // Invalida cache para refetch
      queryClient.invalidateQueries({ queryKey: ['user'] })
    },
  })
}
```

### Uso no Componente

```typescript
'use client'

import { useLogin } from '@/query/login/useLogin'

export default function LoginForm() {
  const loginMutation = useLogin()

  const handleSubmit = async data => {
    await loginMutation.mutateAsync(data)
    router.push('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* ... */}
      <button disabled={loginMutation.isPending}>
        {loginMutation.isPending ? 'Entrando...' : 'Entrar'}
      </button>
    </form>
  )
}
```

---

## 📋 Checklist para Criar Nova Query

### 1. Criar pasta

```bash
query/getExpenses/
```

### 2. Criar função pura (`getExpenses.ts`)

```typescript
export async function getExpenses() {
  const response = await api.get('/expenses')
  return response.data
}
```

### 3. Criar hook (`useGetExpenses.ts`)

```typescript
'use client'

export const getExpensesKey = ['expenses']

export function useGetExpenses(options) {
  return useQuery({
    queryKey: getExpensesKey,
    queryFn: getExpenses,
    initialData: options?.initialData,
  })
}
```

### 4. Usar no Server

```typescript
const expenses = await getExpenses()
return <ExpenseList initialData={expenses} />
```

### 5. Usar no Client

```typescript
'use client'

const { data } = useGetExpenses({ initialData })
```

---

## 🎯 Padrões de Nome

### Queries (GET)

- Pasta: `getUsers/`
- Função: `getUsers.ts` → `getUsers()`
- Hook: `useGetUsers.ts` → `useGetUsers()`
- Key: `getUsersKey = ['users']`

### Mutations (POST/PUT/DELETE)

- Pasta: `createExpense/`
- Função: `createExpense.ts` → `createExpense()`
- Hook: `useCreateExpense.ts` → `useCreateExpense()`

---

## 💡 Dicas

### Invalidar Cache

```typescript
queryClient.invalidateQueries({ queryKey: ['expenses'] })
```

### Atualizar Cache Diretamente

```typescript
queryClient.setQueryData(['expenses'], newData)
```

### Optimistic Updates

```typescript
onMutate: async (newExpense) => {
  await queryClient.cancelQueries({ queryKey: ['expenses'] })
  const previous = queryClient.getQueryData(['expenses'])

  queryClient.setQueryData(['expenses'], old => [...old, newExpense])

  return { previous }
},
onError: (err, newExpense, context) => {
  queryClient.setQueryData(['expenses'], context.previous)
}
```

---

## 🔥 Vantagens dessa Arquitetura

1. ✅ **SSR otimizado** - Dados vêm do servidor
2. ✅ **Cache inteligente** - React Query gerencia tudo
3. ✅ **Reusável** - Mesma função no server e client
4. ✅ **Type-safe** - TypeScript em tudo
5. ✅ **Invalidação fácil** - `queryClient.invalidateQueries()`
6. ✅ **Loading states** - `isLoading`, `isPending`, etc
7. ✅ **Error handling** - `isError`, `error`
8. ✅ **Optimistic updates** - UX instantânea

---

## 📚 Próximos Passos

Criar queries para:

- [ ] `getExpenses` / `useGetExpenses`
- [ ] `createExpense` / `useCreateExpense`
- [ ] `updateExpense` / `useUpdateExpense`
- [ ] `deleteExpense` / `useDeleteExpense`
- [ ] `getCategories` / `useGetCategories`
- [ ] `getSubcategories` / `useGetSubcategories`
