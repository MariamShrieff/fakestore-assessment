export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: { rate: number; count: number };
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type LocalUser = {
  username: string;
  password: string;
  createdAt: string;
};
