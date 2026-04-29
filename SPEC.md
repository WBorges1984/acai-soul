# SPEC - Landing Page Açaiteria

## 1. Project Overview

- **Project Name:** Açai Soul
- **Type:** Landing Page (Single Page Application)
- **Core Functionality:** Website institucional para açaiteria com cardápio, promoções, informações de contato e formulário de pedidos
- **Target Users:** Clientes locais interessados em açaí, smoothies e sorvetes

## 2. Tech Stack

- React 18+
- Vite 5+
- TypeScript
- CSS Modules ou Styled Components
- Responsivo (Mobile-first)

## 3. UI/UX Direction

### Visual Style
- **Theme:** Tropical/Fresh - cores vibrantes representando açaí e frutas
- **Aesthetic:** Moderno, limpo, apelo visual forte em imagens de produtos

### Color Palette
- **Primary:** `#6B2D5C` (Açaí escuro)
- **Secondary:** `#FF6B35` (Laranja vibrante - frutas)
- **Accent:** `#FFD23F` (Amarelo - destaque/promoções)
- **Background:** `#FFF8F5` (Off-white cálido)
- **Text:** `#2D2D2D` (Dark gray)
- **Success:** `#4CAF50` (Verde - disponível)

### Typography
- **Headings:** Poppins (Bold, Semibold)
- **Body:** Inter ou Poppins (Regular)
- **Accent:** Playfair Display (para logo/títulos especiais)

### Layout Structure

#### Header (Sticky)
- Logo (esquerda)
- Navigation: Cardápio | Promoções | Sobre | Contato
- Botão CTA: "Fazer Pedido"
- Mobile: Hamburger menu

#### Hero Section
- Background: Imagem de açaí com overlay escuro
- Headline principal: "O Açaí Mais Delicioso da Cidade"
- Subheadline: "Feito com ingredientes frescos e naturais"
- CTA Button: "Ver Cardápio"
- Secondary CTA: "NosVisite"

#### Featured Products (Grid)
- Título: "Nossos Favoritos"
- Grid 3 colunas (desktop), 2 (tablet), 1 (mobile)
- Cards com imagem, nome, descrição, preço
- Hover: escala suave + sombra

#### Services/Benefits
- Ícones + texto curto
- Benefícios: "100% Natural", "Entrega Rápida", "Ingredientes Frescos", "Sabores Variados"

#### Menu Section
- Abas/categorias: Açaí | Smoothies | Sorvetes | Combos
- Lista de itens com preço e descrição
- Destaque para promoções

#### Testimonials
- Carrossel ou grid de depoimentos
- Foto, nome, avaliação (estrelas), texto

#### Contact/Location
- Mapa (embed)
- Endereço, telefone, horários
- Formulário de contato simples

#### Footer
- Logo
- Links rápidos
- Redes sociais (Instagram, WhatsApp)
- Copyright

### Components

1. **Button** - Variantes: primary, secondary, outline
2. **ProductCard** - Imagem, título, descrição, preço, botão
3. **NavBar** - Responsive navigation
4. **Hero** - Background image, text, CTAs
5. **Section** - Reusable section wrapper
6. **MenuItem** - Item do cardápio
7. **TestimonialCard** - Depoimento
8. **Footer** - Links e informações
9. **Modal** - Para promoções/popups

### Animations
- Fade-in em scroll (Intersection Observer)
- Hover em cards (scale 1.02-1.05)
- Smooth scroll para seções
- Navbar transparante → solid no scroll

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 4. Acceptance Criteria

- [ ] Landing page carrega sem erros
- [ ]Todas as seções visíveis e funcionais
- [ ] Layout responsivo em todos breakpoints
- [ ] Navegação suave entre seções
- [ ] Imagens de qualidade e otimizadas
- [ ] Botões com hover states
- [ ] Formulário funcional (visual only)
- [ ] Performance: Lighthouse > 90
- [ ] Acessibilidade básica (contraste, labels)

## 5. Assets Needed

- Imagens de produtos (açaí, smoothies, sorvetes)
- Ícones (WhatsApp, Instagram, localização)
- Imagem de background hero
- Fotos de depoimentos (placeholder ou URLs)