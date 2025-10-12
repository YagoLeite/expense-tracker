# 🎨 Material Symbols - Ícones Disponíveis

## 📖 Como Usar

```tsx
import { Icon } from '@/components/ui'

<Icon name="restaurant" />           // Ícone vazio
<Icon name="restaurant" filled />    // Ícone preenchido
<Icon name="restaurant" size={32} /> // Ícone maior
<Icon name="restaurant" color="primary" /> // Com cor
```

---

## 🏷️ Ícones Úteis para Categorias de Despesas

### Alimentação

- `restaurant` - Restaurante
- `lunch_dining` - Almoço
- `dinner_dining` - Jantar
- `local_pizza` - Pizza
- `local_cafe` - Café
- `shopping_cart` - Supermercado
- `fastfood` - Fast food
- `ramen_dining` - Comida asiática

### Transporte

- `directions_car` - Carro
- `local_taxi` - Táxi/Uber
- `directions_bus` - Ônibus
- `train` - Trem
- `subway` - Metrô
- `directions_bike` - Bicicleta
- `local_gas_station` - Posto de gasolina
- `local_parking` - Estacionamento

### Moradia

- `home` - Casa
- `apartment` - Apartamento
- `bed` - Quarto
- `chair` - Móveis
- `cleaning_services` - Limpeza

### Contas/Fixo

- `bolt` - Energia elétrica
- `water_drop` - Água
- `wifi` - Internet
- `phone_iphone` - Celular
- `credit_card` - Cartão
- `account_balance` - Banco

### Lazer

- `movie` - Cinema
- `theaters` - Teatro
- `sports_esports` - Videogame
- `fitness_center` - Academia
- `beach_access` - Praia
- `music_note` - Música
- `menu_book` - Livro
- `celebration` - Festa

### Saúde

- `local_hospital` - Hospital
- `local_pharmacy` - Farmácia
- `medical_services` - Médico
- `favorite` - Saúde
- `healing` - Tratamento
- `dentistry` - Dentista

### Educação

- `school` - Escola
- `library_books` - Livros
- `laptop` - Computador/curso
- `book` - Livro
- `science` - Ciência

### Compras

- `shopping_bag` - Compras
- `store` - Loja
- `checkroom` - Roupa
- `watch` - Acessórios
- `toys` - Brinquedos

### Trabalho

- `work` - Trabalho
- `business_center` - Pasta
- `print` - Impressão
- `computer` - Computador

### Outros

- `help` - Ajuda/Outros
- `more_horiz` - Mais opções
- `category` - Categoria genérica
- `label` - Etiqueta
- `bookmark` - Marcador

---

## 💰 Ícones para Ações/UI

### Ações

- `add` - Adicionar
- `edit` - Editar
- `delete` - Deletar
- `save` - Salvar
- `close` - Fechar
- `check` - Confirmar
- `cancel` - Cancelar

### Navegação

- `arrow_back` - Voltar
- `arrow_forward` - Avançar
- `menu` - Menu
- `more_vert` - Mais (vertical)
- `expand_more` - Expandir
- `chevron_right` - Seta direita

### Informação

- `info` - Informação
- `warning` - Aviso
- `error` - Erro
- `check_circle` - Sucesso
- `help` - Ajuda

### Filtros/Ordenação

- `filter_list` - Filtrar
- `sort` - Ordenar
- `search` - Buscar
- `calendar_today` - Calendário

### Dinheiro

- `attach_money` - Dinheiro
- `payments` - Pagamentos
- `account_balance_wallet` - Carteira
- `trending_up` - Subindo (economia)
- `trending_down` - Descendo (gasto)

---

## 🔗 Ver Todos os Ícones

Acesse: https://fonts.google.com/icons

Busque pelo nome e copie!

---

## 💾 Como Salvar no Banco

```typescript
// Categoria
{
  name: "Alimentação",
  icon: "restaurant",  // ← Só o nome!
  color: "#10B981"
}

// Subcategoria
{
  name: "Almoço",
  icon: "lunch_dining",  // ← Só o nome!
}

// Uso no frontend
<Icon name={category.icon} color={category.color} />
```

Simples assim! ✨
