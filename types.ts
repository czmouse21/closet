
export interface Product {
  id: string;
  name: string;
  brand: string;
  priceNew: number;
  priceUsedMin: number;
  inStockNew: boolean;
  images: string[];
  description: string;
  category: string;
}

export interface UsedItem {
  id: string;
  productId: string;
  condition: 'S' | 'A' | 'B';
  price: number;
  seller: string;
  size: string;
  images: string[];
}

export interface MyClosetItem {
  id: string;
  product: Product;
  purchaseDate: string;
  estimatedResaleValue: number;
}

export interface CartItem {
  id: string;
  product: Product;
  isUsed: boolean;
  usedItemId?: string;
  price: number;
  quantity: number;
}

export enum View {
  HOME = 'home',
  SEARCH = 'search',
  CLOSET = 'closet',
  PROFILE = 'profile',
  DETAIL = 'detail',
  CART = 'cart'
}
