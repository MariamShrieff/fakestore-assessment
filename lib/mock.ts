import type { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 101,
    title: 'AirPods Max',
    price: 549,
    description: 'A perfect balance of high-fidelity audio and the effortless magic of AirPods.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg',
    rating: { rate: 4.6, count: 121 },
  },
  {
    id: 102,
    title: 'Bose BT Earphones',
    price: 289,
    description: 'Premium wireless sound with noise reduction and long-lasting comfort.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg',
    rating: { rate: 4.2, count: 98 },
  },
  {
    id: 103,
    title: 'VIVEFOX Headphones',
    price: 39,
    description: 'Wired stereo headsets with mic and clear audio.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2.jpg',
    rating: { rate: 4.0, count: 77 },
  },
  {
    id: 104,
    title: 'Wireless Earbuds, IPX8',
    price: 89,
    description: 'Sport earbuds with water resistance and strong bass.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg',
    rating: { rate: 4.3, count: 141 },
  },
];
