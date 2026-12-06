import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { cartAPI } from '@/services/api';
import { useAuth } from './AuthContext';
import { toast } from 'sonner';

// Types
interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  totalAmount: number;
  itemCount: number;
  isLoading: boolean;
}

type CartAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_CART'; payload: { items: CartItem[]; totalAmount: number } }
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'UPDATE_ITEM'; payload: { productId: string; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'CLEAR_CART' };

interface CartContextType extends CartState {
  addToCart: (product: Omit<CartItem, 'quantity'>, quantity?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

// Initial state
const initialState: CartState = {
  items: [],
  totalAmount: 0,
  itemCount: 0,
  isLoading: false,
};

// Reducer
const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    case 'SET_CART':
      return {
        ...state,
        items: action.payload.items,
        totalAmount: action.payload.totalAmount,
        itemCount: action.payload.items.reduce((total, item) => total + item.quantity, 0),
        isLoading: false,
      };
    case 'ADD_ITEM': {
      const existingItemIndex = state.items.findIndex(
        item => item.productId === action.payload.productId
      );
      
      let newItems: CartItem[];
      if (existingItemIndex > -1) {
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        newItems = [...state.items, action.payload];
      }
      
      const newTotalAmount = newItems.reduce((total, item) => total + (item.price * item.quantity), 0);
      const newItemCount = newItems.reduce((total, item) => total + item.quantity, 0);
      
      return {
        ...state,
        items: newItems,
        totalAmount: newTotalAmount,
        itemCount: newItemCount,
      };
    }
    case 'UPDATE_ITEM': {
      const newItems = state.items.map(item =>
        item.productId === action.payload.productId
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      
      const newTotalAmount = newItems.reduce((total, item) => total + (item.price * item.quantity), 0);
      const newItemCount = newItems.reduce((total, item) => total + item.quantity, 0);
      
      return {
        ...state,
        items: newItems,
        totalAmount: newTotalAmount,
        itemCount: newItemCount,
      };
    }
    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.productId !== action.payload);
      const newTotalAmount = newItems.reduce((total, item) => total + (item.price * item.quantity), 0);
      const newItemCount = newItems.reduce((total, item) => total + item.quantity, 0);
      
      return {
        ...state,
        items: newItems,
        totalAmount: newTotalAmount,
        itemCount: newItemCount,
      };
    }
    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        totalAmount: 0,
        itemCount: 0,
      };
    default:
      return state;
  }
};

// Create context
const CartContext = createContext<CartContextType | undefined>(undefined);

// Provider component
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { user, isAuthenticated } = useAuth();

  const refreshCart = useCallback(async () => {
    if (!user) return;
    
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await cartAPI.getCart(user.id);
      dispatch({
        type: 'SET_CART',
        payload: {
          items: response.cart.items || [],
          totalAmount: response.cart.totalAmount || 0,
        },
      });
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      toast.error('Failed to load cart');
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [user]);

  // Load cart when user logs in
  useEffect(() => {
    if (isAuthenticated && user) {
      refreshCart();
    } else {
      dispatch({ type: 'CLEAR_CART' });
    }
  }, [isAuthenticated, user, refreshCart]);

  const addToCart = async (product: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    if (!isAuthenticated || !user) {
      toast.error('Please log in to add items to cart');
      return;
    }

    try {
      const productData = {
        ...product,
        quantity,
      };

      await cartAPI.addToCart(productData);
      dispatch({ type: 'ADD_ITEM', payload: productData });
      toast.success('Item added to cart!');
    } catch (error) {
      console.error('Failed to add to cart:', error);
      toast.error('Failed to add item to cart');
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (!isAuthenticated || !user) return;

    try {
      await cartAPI.updateCartItem(productId, quantity);
      dispatch({ type: 'UPDATE_ITEM', payload: { productId, quantity } });
    } catch (error) {
      console.error('Failed to update cart:', error);
      toast.error('Failed to update cart');
    }
  };

  const removeFromCart = async (productId: string) => {
    if (!isAuthenticated || !user) return;

    try {
      await cartAPI.removeFromCart(productId);
      dispatch({ type: 'REMOVE_ITEM', payload: productId });
      toast.success('Item removed from cart');
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      toast.error('Failed to remove item from cart');
    }
  };

  const clearCart = async () => {
    if (!isAuthenticated || !user) return;

    try {
      await cartAPI.clearCart();
      dispatch({ type: 'CLEAR_CART' });
    } catch (error) {
      console.error('Failed to clear cart:', error);
      toast.error('Failed to clear cart');
    }
  };

  const value: CartContextType = {
    ...state,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Hook to use cart context
export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

