import { create } from 'zustand';

export type Product = {
  id: string;
  farmerId: string;
  farmerName: string;
  name: string;
  image: string;
  basePrice: number; // The price entered by farmer
  finalPrice: number; // The calculated price
  unit: string;
  stock: number;
};

export type CartItem = {
  product: Product;
  quantity: number; // in unit (e.g. kg)
};

export type Order = {
  id: string;
  items: CartItem[];
  totalPrice: number;
  location: string;
  date: string;
  status: string;
};

interface AppState {
  role: 'customer' | 'farmer';
  setRole: (role: 'customer' | 'farmer') => void;
  
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  
  farmerWallet: number;
  addFundsToWallet: (amount: number) => void;
  withdrawFunds: (amount: number) => boolean;

  orders: Order[];
  placeOrder: (location: string) => void;
}

// Initial mock products
const initialProducts: Product[] = [
  {
    id: 'p1',
    farmerId: 'f1',
    farmerName: 'علی محمدی',
    name: 'سیب سرخ دماوند',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?auto=format&fit=crop&q=80&w=400',
    basePrice: 50000,
    finalPrice: 69500, // 50000 * 1.39
    unit: 'کیلوگرم',
    stock: 100
  },
  {
    id: 'p2',
    farmerId: 'f1',
    farmerName: 'علی محمدی',
    name: 'گردو تویسرکان',
    image: 'https://images.unsplash.com/photo-1610427847424-64df4249a21b?auto=format&fit=crop&q=80&w=400',
    basePrice: 200000,
    finalPrice: 278000, // 200000 * 1.39
    unit: 'کیلوگرم',
    stock: 50
  },
  {
    id: 'p3',
    farmerId: 'f2',
    farmerName: 'حسن رضایی',
    name: 'پرتقال تامسون شمال',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=400',
    basePrice: 30000,
    finalPrice: 41700, 
    unit: 'کیلوگرم',
    stock: 200
  }
];

export const useStore = create<AppState>((set) => ({
  role: 'customer',
  setRole: (role) => set({ role }),
  
  products: initialProducts,
  addProduct: (product) => set((state) => ({ 
    products: [...state.products, { ...product, id: Math.random().toString(36).substr(2, 9) }] 
  })),
  
  cart: [],
  addToCart: (product, quantity) => set((state) => {
    const existing = state.cart.find(item => item.product.id === product.id);
    if (existing) {
      return {
        cart: state.cart.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        )
      };
    }
    return { cart: [...state.cart, { product, quantity }] };
  }),
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.product.id !== productId)
  })),
  clearCart: () => set({ cart: [] }),
  
  farmerWallet: 1500000, // Mock initial balance
  addFundsToWallet: (amount) => set((state) => ({ farmerWallet: state.farmerWallet + amount })),
  withdrawFunds: (amount) => {
    let success = false;
    set((state) => {
      if (state.farmerWallet >= amount) {
        success = true;
        return { farmerWallet: state.farmerWallet - amount };
      }
      return state;
    });
    return success;
  },

  orders: [],
  placeOrder: (location) => set((state) => {
    if (state.cart.length === 0) return state;
    
    // Calculate total
    const totalPrice = state.cart.reduce((sum, item) => sum + (item.product.finalPrice * item.quantity), 0);
    
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      items: [...state.cart],
      totalPrice,
      location,
      date: new Date().toISOString(),
      status: 'ثبت شده'
    };

    // Give farmers their money (basePrice * 1.12)
    // In a real app we'd map items to specific farmers, for this mock we just add it to the generic farmerWallet
    const farmerEarned = state.cart.reduce((sum, item) => sum + (item.product.basePrice * 1.12 * item.quantity), 0);

    return { 
      orders: [newOrder, ...state.orders],
      cart: [],
      farmerWallet: state.farmerWallet + farmerEarned
    };
  })
}));
