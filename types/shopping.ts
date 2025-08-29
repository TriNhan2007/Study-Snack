export interface FoodItem {
  id: string;
  name: string;
  price: number;
  image?: string;
  emoji: string;
  category: 'food' | 'drink';
}

export interface CartItem extends FoodItem {
  quantity: number;
  buyerName: string;
  buyerType: 'student' | 'teacher';
  notes?: string;
}

export interface AdditionalPayment {
  id: string;
  buyerName: string;
  amount: number;
  description: string;
}

export interface ShoppingState {
  cartItems: CartItem[];
  additionalPayments: AdditionalPayment[];
  addToCart: (item: FoodItem, buyerName: string, buyerType: 'student' | 'teacher', notes?: string) => void;
  updateCartItem: (id: string, updates: Partial<CartItem>) => void;
  removeFromCart: (id: string) => void;
  addAdditionalPayment: (payment: Omit<AdditionalPayment, 'id'>) => void;
  removeAdditionalPayment: (id: string) => void;
  getTotalAmount: () => number;
  getTotalItems: () => number;
}