# 💰 Expense Tracker

Um rastreador de despesas pessoais construído com Next.js para aprender backend!

## 🚀 Tecnologias

- **Next.js 15** - Framework React com backend integrado
- **TypeScript** - JavaScript com tipos
- **Chakra UI** - Biblioteca de componentes
- **Framer Motion** - Animações
- **Node.js** - Backend (rodando dentro do Next.js)

## 📚 Conceitos de Backend que você vai aprender

### 1. **API Routes** (Rotas de API)
- São arquivos especiais que criam endpoints no backend
- Ficam na pasta `src/app/api/`
- Exemplo: `src/app/api/expenses/route.ts` cria a rota `/api/expenses`

### 2. **Métodos HTTP**
- **GET**: Buscar dados (ex: listar despesas)
- **POST**: Criar dados (ex: adicionar nova despesa)
- **PUT/PATCH**: Atualizar dados (ex: editar despesa)
- **DELETE**: Deletar dados (ex: remover despesa)

### 3. **Banco de Dados**
- Onde os dados ficam salvos permanentemente
- Vamos começar simples com arquivos JSON
- Depois podemos migrar para um banco de verdade (PostgreSQL, MongoDB, etc)

### 4. **Validação de Dados**
- Verificar se os dados enviados pelo frontend estão corretos
- Prevenir erros e problemas de segurança

## 🏃 Como Rodar

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do Projeto

```
expense-tracker/
├── src/
│   ├── app/                    # Páginas e rotas
│   │   ├── api/               # 🔥 BACKEND - APIs ficam aqui!
│   │   ├── layout.tsx         # Layout geral
│   │   ├── page.tsx           # Página inicial
│   │   └── providers.tsx      # Configuração Chakra UI
│   ├── components/            # Componentes React
│   ├── lib/                   # Funções auxiliares
│   └── types/                 # Tipos TypeScript
├── public/                    # Arquivos estáticos
└── package.json              # Dependências do projeto
```

## 🎯 Próximos Passos

1. Criar a API de despesas (`/api/expenses`)
2. Adicionar formulário para criar despesas
3. Listar despesas com dados reais da API
4. Adicionar edição e exclusão
5. Adicionar gráficos e estatísticas

