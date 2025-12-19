
import { Product, UsedItem, MyClosetItem } from './types.ts';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Samba OG Shoes',
    brand: 'Adidas',
    priceNew: 139000,
    priceUsedMin: 85000,
    inStockNew: false,
    images: ['https://picsum.photos/seed/samba1/600/800', 'https://picsum.photos/seed/samba2/600/800'],
    description: 'The iconic Samba OG shoes, a staple of streetwear and terrace culture.',
    category: 'Footwear'
  },
  {
    id: 'p2',
    name: 'Big Fit Oxford Shirt',
    brand: 'Polo Ralph Lauren',
    priceNew: 219000,
    priceUsedMin: 120000,
    inStockNew: true,
    images: ['https://picsum.photos/seed/polo1/600/800', 'https://picsum.photos/seed/polo2/600/800'],
    description: 'A classic Oxford shirt with an oversized fit for a modern look.',
    category: 'Tops'
  },
  {
    id: 'p3',
    name: 'Standard Fit Jeans 001',
    brand: 'A.P.C.',
    priceNew: 320000,
    priceUsedMin: 180000,
    inStockNew: true,
    images: ['https://picsum.photos/seed/apc1/600/800', 'https://picsum.photos/seed/apc2/600/800'],
    description: 'High-quality Japanese selvedge denim with a timeless straight cut.',
    category: 'Bottoms'
  },
  {
    id: 'p4',
    name: 'Tabi Mary Jane',
    brand: 'Maison Margiela',
    priceNew: 1250000,
    priceUsedMin: 780000,
    inStockNew: false,
    images: ['https://picsum.photos/seed/tabi1/600/800', 'https://picsum.photos/seed/tabi2/600/800'],
    description: 'Signature split-toe Tabi Mary Jane shoes in polished leather.',
    category: 'Footwear'
  }
];

export const MOCK_USED_ITEMS: UsedItem[] = [
  {
    id: 'u1',
    productId: 'p1',
    condition: 'A',
    price: 95000,
    seller: 'VintageKing',
    size: '270',
    images: ['https://picsum.photos/seed/used1/400/400']
  },
  {
    id: 'u2',
    productId: 'p1',
    condition: 'B',
    price: 85000,
    seller: 'EcoShopper',
    size: '265',
    images: ['https://picsum.photos/seed/used2/400/400']
  },
  {
    id: 'u3',
    productId: 'p4',
    condition: 'S',
    price: 950000,
    seller: 'LuxuryResell',
    size: '37',
    images: ['https://picsum.photos/seed/used3/400/400']
  }
];

export const MOCK_MY_CLOSET: MyClosetItem[] = [
  {
    id: 'c1',
    product: MOCK_PRODUCTS[1],
    purchaseDate: '2023-11-15',
    estimatedResaleValue: 145000
  },
  {
    id: 'c2',
    product: MOCK_PRODUCTS[2],
    purchaseDate: '2024-01-20',
    estimatedResaleValue: 210000
  }
];
