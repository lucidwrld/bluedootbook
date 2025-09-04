import React, { createContext, useReducer } from 'react';
import { AppState, AppAction, AppContextType } from '../types';

 
const initialState: AppState = {
  user: null,
  products: [
    {
      id: '1',
      name: 'Zealot 80W',
      price: 113680,
      category: 'Electronics',
      description: 'Zealot 80W Super Bass Bluetooth Speaker With 16000mAh Battery S97',
      image: 'https://res.cloudinary.com/drgf43gkp/image/upload/v1756987390/1_mq2lrn.jpg',
      rating: 4.5,
      stock: 15
    },
    {
      id: '2',
      name: 'Binbond Watch',
      price: 10475,
      category: 'Fashion',
      description: "BINBOND Men's Watch Fashion Waterproof Sport Quartz Business Watch",
      image: 'https://res.cloudinary.com/drgf43gkp/image/upload/v1756987390/2_kzvxte.jpg',
      rating: 4.3,
      stock: 8
    },
    {
      id: '3',
      name: 'Levi T-Shirt',
      price: 39999,
      category: 'Clothing',
      description: "Levi's Men's Coloured Logo T-Shirt",
      image: 'https://res.cloudinary.com/drgf43gkp/image/upload/v1756987391/3_rndlt5.jpg',
      rating: 4.7,
      stock: 25
    },
    {
      id: '4',
      name: 'P47 Headset',
      price: 5904,
      category: 'Electronics',
      description: 'P47 Wireless Bluetooth Headphones',
      image: 'https://res.cloudinary.com/drgf43gkp/image/upload/v1756987391/4_l018db.jpg',
      rating: 4.8,
      stock: 12
    },
    {
      id: '5',
      name: 'NIVEA Cream',
      price: 11999,
      category: 'Beauty',
      description: 'NIVEA Radiant & Beauty Even Glow Body Lotion For Women - 400ml - Pack Of 2',
      image: 'https://res.cloudinary.com/drgf43gkp/image/upload/v1756987390/5_c1z3kr.jpg',
      rating: 4.4,
      stock: 6
    },
    {
      id: '6',
      name: 'Solar Generator',
      price: 1288174,
      category: 'Appliances',
      description: 'ECOFLOW 2048Wh,2400W DELTA 2 Max Portable Solar Generator',
      image: 'https://res.cloudinary.com/drgf43gkp/image/upload/v1756987390/6_i2umpy.jpg',
      rating: 4.6,
      stock: 20
    }
  ],
  cart: [],
  searchTerm: '',
  selectedCategory: '',
  priceRange: [0, 10000000],
  currentPage: 1,
  isLoading: false
};

// Reducer function
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload };
    case 'LOGOUT':
      return { ...state, user: null, cart: [] };
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload, currentPage: 1 };
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload, currentPage: 1 };
    case 'SET_PRICE_RANGE':
      return { ...state, priceRange: action.payload, currentPage: 1 };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? action.payload : p
        )
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload)
      };
    default:
      return state;
  }
};
 
export const AppContext = createContext<AppContextType | null>(null);
 
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};