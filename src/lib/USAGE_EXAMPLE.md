# 🚀 Como Usar a API Client

## 📦 Imports

```typescript
import api from '@/lib/api'
import { login, register, logout, isAuthenticated, getMe } from '@/lib/auth'
```

---

## 🔐 Autenticação

### Registrar Novo Usuário

```typescript
try {
  const result = await register({
    email: 'usuario@email.com',
    password: 'senha123',
    first_name: 'João',
    last_name: 'Silva',
  })

  console.log('Usuário criado:', result.user)
} catch (error) {
  console.error('Erro ao registrar:', error)
}
```

### Fazer Login

```typescript
try {
  const result = await login({
    email: 'usuario@email.com',
    password: 'senha123',
  })

  console.log('Login realizado!', result.user)
  // Tokens são salvos automaticamente no localStorage
} catch (error) {
  console.error('Erro ao fazer login:', error)
}
```

### Pegar Dados do Usuário Logado

```typescript
try {
  const { user, profile } = await getMe()
  console.log('Usuário:', user)
  console.log('Perfil:', profile)
} catch (error) {
  console.error('Erro ao buscar usuário:', error)
}
```

### Fazer Logout

```typescript
logout() // Remove tokens e redireciona para /login
```

### Verificar se Está Logado

```typescript
if (isAuthenticated()) {
  console.log('Usuário está logado!')
} else {
  console.log('Usuário NÃO está logado')
}
```

---

## 💰 Requisições Personalizadas

### GET

```typescript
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
import { login } from '@/lib/auth'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await login({ email, password })
      // Redirecionar para dashboard
      window.location.href = '/'
    } catch (error) {
      alert('Erro ao fazer login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Entrando...' : 'Entrar'}
      </button>
    </form>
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
