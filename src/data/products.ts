export interface Product {
  id: number;
  name: string;
  category: 'frais' | 'fumé' | 'préparé' | 'spécialité';
  price: number;
  image: string;
  description: string;
  stock: number;
  tags: string[];
  isNew?: boolean;
  isPromo?: boolean;
  discountPercent?: number;
  weight?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Filet de Truite Fraîche',
    category: 'frais',
    price: 16.90,
    image: 'https://images.pexels.com/photos/8980920/pexels-photo-8980920.jpeg',
    description: 'Filet de truite fraîche pêchée dans nos rivières locales. Sans arêtes et prêt à cuisiner.',
    stock: 45,
    tags: ['frais', 'local', 'sans arêtes'],
    weight: '250g'
  },
  {
    id: 2,
    name: 'Truite Fumée Traditionnelle',
    category: 'fumé',
    price: 22.50,
    image: 'https://images.pexels.com/photos/7174587/pexels-photo-7174587.jpeg',
    description: 'Truite fumée selon une recette traditionnelle au bois de hêtre. Idéale sur des toasts.',
    stock: 30,
    tags: ['fumé', 'tradition', 'apéritif'],
    isNew: true,
    weight: '200g'
  },
  {
    id: 3,
    name: 'Rillettes de Truite aux Herbes',
    category: 'préparé',
    price: 8.90,
    image: 'https://images.pexels.com/photos/6419733/pexels-photo-6419733.jpeg',
    description: 'Délicieuses rillettes de truite aux herbes fraîches. Parfait pour l\'apéritif.',
    stock: 25,
    tags: ['rillettes', 'herbes', 'apéritif'],
    weight: '125g'
  },
  {
    id: 4,
    name: 'Truite Entière Vidée',
    category: 'frais',
    price: 12.90,
    image: 'https://images.pexels.com/photos/8353377/pexels-photo-8353377.jpeg',
    description: 'Truite entière vidée, prête à être cuisinée selon vos préférences.',
    stock: 18,
    tags: ['frais', 'entier', 'cuisine'],
    weight: '350-400g'
  },
  {
    id: 5,
    name: 'Carpaccio de Truite Citron-Aneth',
    category: 'préparé',
    price: 14.50,
    image: 'https://images.pexels.com/photos/4871111/pexels-photo-4871111.jpeg',
    description: 'Carpaccio de truite mariné au citron et à l\'aneth. Prêt à servir.',
    stock: 15,
    tags: ['carpaccio', 'citron', 'aneth', 'prêt à servir'],
    isNew: true,
    weight: '150g'
  },
  {
    id: 6,
    name: 'Pavé de Truite Mariné',
    category: 'préparé',
    price: 18.90,
    image: 'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg',
    description: 'Pavé de truite mariné aux épices douces, prêt à cuire.',
    stock: 20,
    tags: ['mariné', 'prêt à cuire', 'épices'],
    weight: '200g'
  },
  {
    id: 7,
    name: 'Œufs de Truite',
    category: 'spécialité',
    price: 24.90,
    image: 'https://images.pexels.com/photos/5852293/pexels-photo-5852293.jpeg',
    description: 'Œufs de truite frais pour sublimer vos plats de fête.',
    stock: 8,
    tags: ['œufs', 'luxe', 'fête'],
    weight: '50g'
  },
  {
    id: 8,
    name: 'Soupe de Truite Safranée',
    category: 'préparé',
    price: 9.90,
    image: 'https://images.pexels.com/photos/6419718/pexels-photo-6419718.jpeg',
    description: 'Soupe de truite au safran, prête à réchauffer.',
    stock: 22,
    tags: ['soupe', 'safran', 'prêt à réchauffer'],
    weight: '500ml'
  }
];

export const featuredProducts = products.filter(p => p.isNew || p.isPromo || p.id % 4 === 0);
