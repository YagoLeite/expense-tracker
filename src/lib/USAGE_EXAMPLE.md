# 🚀 Como Usar a API Client

## 📦 Imports

```typescript
import api from '@/lib/api'
import { logout, isAuthenticated, getToken } from '@/lib/auth'
```

---

## 🔐 Autenticação

### ⚠️ IMPORTANTE

As funções de **login**, **register** e **getUser** agora estão na pasta `query/` para aproveitar o React Query!

**Use assim:**

```typescript
import { login } from '@/query/login/login'
import { useLogin } from '@/query/login/useLogin'
import { getUser } from '@/query/getUser/getUser'
import { useGetUser } from '@/query/getUser/useGetUser'
```

Veja a documentação completa em: `src/query/README.md`

---

## 🔧 Utilitários de Auth

### Fazer Logout

```typescript
import { logout } from '@/lib/auth'

logout() // Remove tokens e redireciona para /login
```

### Verificar se Está Logado

```typescript
import { isAuthenticated } from '@/lib/auth'

if (isAuthenticated()) {
  console.log('Usuário está logado!')
} else {
  console.log('Usuário NÃO está logado')
}
```

### Pegar Token Atual

```typescript
import { getToken } from '@/lib/auth'

const token = getToken()
console.log('Token:', token)
```

---

## 💰 Requisições Personalizadas

O cliente da API já adiciona o token automaticamente!

### GET

```typescript
import api from '@/lib/api'

const response = await api.get('/expenses')
console.log(response.data)
```

### POST

```typescript
const response = await api.post('/expenses', {
  amount: 50.0,
  description: 'Almoço',
  date: '2024-10-11',
})
console.log(response.data)
```

### PUT

```typescript
const response = await api.put('/expenses/123', {
  amount: 60.0,
})
console.log(response.data)
```

### DELETE

```typescript
const response = await api.delete('/expenses/123')
console.log(response.data)
```

---

## 🎯 Uso em Componentes React

```typescript
'use client'

import { useState } from 'react'
import { useLogin } from '@/query/login/useLogin'
import { logout, isAuthenticated } from '@/lib/auth'

export default function AuthExample() {
  const loginMutation = useLogin()

  const handleLogin = async (email: string, password: string) => {
    try {
      await loginMutation.mutateAsync({ email, password })
      // Tokens são salvos automaticamente
      window.location.href = '/'
    } catch (error) {
      console.error('Erro ao fazer login:', error)
    }
  }

  return (
    <div>
      {isAuthenticated() ? (
        <button onClick={logout}>Sair</button>
      ) : (
        <button onClick={() => handleLogin('user@email.com', 'senha123')}>
          Entrar
        </button>
      )}
    </div>
  )
}
```

---

## 🔄 Refresh Token Automático

O cliente da API já está configurado para:

1. ✅ Detectar quando o token expira (erro 401)
2. ✅ Renovar automaticamente usando o refresh_token
3. ✅ Refazer a requisição original com o novo token
4. ✅ Se falhar, redirecionar para /login

**Você não precisa fazer nada!** É automático. 🎉

---

## ❌ Tratamento de Erros

```typescript
import api from '@/lib/api'

try {
  await api.post('/expenses', data)
} catch (error: any) {
  if (error.response) {
    // Erro da API (4xx, 5xx)
    console.error('Status:', error.response.status)
    console.error('Mensagem:', error.response.data.error)
  } else if (error.request) {
    // Requisição foi feita mas sem resposta
    console.error('Sem resposta do servidor')
  } else {
    // Erro ao configurar a requisição
    console.error('Erro:', error.message)
  }
}
```

---

## 📚 Mais Informações

- **React Query Pattern:** `src/query/README.md`
- **Queries disponíveis:** `src/query/`
