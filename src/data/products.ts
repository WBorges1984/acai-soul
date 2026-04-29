export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Açaí Premium',
    description: 'Açaí natural com frutas frescas, granola caseira e mel',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop',
    category: 'Açaí',
    featured: true,
  },
  {
    id: 2,
    name: 'Smoothie Tropical',
    description: 'Mistura de manga, abacaxi e coco fresco',
    price: 18.90,
    image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&h=300&fit=crop',
    category: 'Smoothies',
    featured: true,
  },
  {
    id: 3,
    name: 'Açaí com Nutella',
    description: 'Açaí cremoso com Nutella, morangos e leite condensado',
    price: 29.90,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&h=300&fit=crop',
    category: 'Açaí',
    featured: true,
  },
  {
    id: 4,
    name: 'Sorvete de Açaí',
    description: 'Sorvete artesanal de açaí com toppings variados',
    price: 15.90,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
    category: 'Sorvetes',
  },
  {
    id: 5,
    name: 'Açaí Fitness',
    description: 'Açaí com banana, aveia, chia e mel puro',
    price: 22.90,
    image: 'https://images.unsplash.com/photo-1626078436805-6a461d34791e?w=400&h=300&fit=crop',
    category: 'Açaí',
  },
  {
    id: 6,
    name: 'Milkshake de Frutas',
    description: 'Milkshake cremoso com frutas da estação',
    price: 19.90,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop',
    category: 'Smoothies',
  },
];

export const menuItems: MenuItem[] = [
  { id: 1, name: 'Açaí Small', description: '200ml', price: 14.90, category: 'Açaí' },
  { id: 2, name: 'Açaí Medium', description: '300ml', price: 19.90, category: 'Açaí' },
  { id: 3, name: 'Açaí Large', description: '400ml', price: 24.90, category: 'Açaí' },
  { id: 4, name: 'Açaí Família', description: '600ml', price: 34.90, category: 'Açaí' },
  { id: 5, name: 'Smoothie Simple', description: '300ml', price: 14.90, category: 'Smoothies' },
  { id: 6, name: 'Smoothie Premium', description: '400ml + extras', price: 22.90, category: 'Smoothies' },
  { id: 7, name: 'Milkshake', description: '400ml', price: 17.90, category: 'Smoothies' },
  { id: 8, name: 'Sorvete Cup', description: '1 bola', price: 8.90, category: 'Sorvetes' },
  { id: 9, name: 'Sorvete Bowl', description: '3 bolas', price: 18.90, category: 'Sorvetes' },
  { id: 10, name: 'Combo Família', description: '2 açaís + 2 smoothies', price: 59.90, category: 'Combos' },
  { id: 11, name: 'Combo Friends', description: '4 açaís medium', price: 69.90, category: 'Combos' },
  { id: 12, name: 'Mega Açaí', description: 'Açaí 1L + 4 toppings', price: 44.90, category: 'Combos' },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Maria Silva',
    text: 'O melhor açaí que já provei! Ingredients muito frescos e atendimento excelente.',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 2,
    name: 'João Santos',
    text: 'Adorei o ambiente e os smoothies são espetaculares. Voltarei com certeza!',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 3,
    name: 'Ana Costa',
    text: 'Açaí fitness delícia,super saudável e saboroso. Recomendo para quem busca qualidade.',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    id: 4,
    name: 'Pedro Oliveira',
    text: 'Melhor opção da cidade! Preços justos e porções generosas.',
    rating: 4,
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
];

export const benefits = [
  {
    icon: '🌿',
    title: '100% Natural',
    description: 'Ingredientes selecionados e libres de conservantes',
  },
  {
    icon: '⚡',
    title: 'Entrega Rápida',
    description: 'Seu pedido pronto em minutos',
  },
  {
    icon: '🍓',
    title: 'Ingredientes Frescos',
    description: 'Frutas frescas todos os dias',
  },
  {
    icon: '🎨',
    title: 'Sabores Variados',
    description: 'Mais de 20 opções de toppings',
  },
];