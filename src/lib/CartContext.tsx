'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface CartItem {
  id: string;
  quantity: number;
  name: string;
  image: string;
  price: number;
  type: 'egg' | 'fish';
  rarity?: 'common' | 'rare' | 'epic' | 'legendary'; // For eggs
}

interface CartContextType {
  items: CartItem[];
  showCart: boolean;
  setShowCart: (show: boolean) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  getItemQuantity: (id: string) => number;
  totalItems: number;
  updateQuantity: (id: string, quantity: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hasMounted, setHasMounted] = useState(false);
  const [showCart, setShowCart] = useState(false);

  // Load cart from localStorage when component mounts
  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        const parsed = JSON.parse(storedCart);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      } catch (e) {
        console.error('Error parsing cart from localStorage:', e);
      }
    }
    setHasMounted(true);
  }, []);

  // Save cart to localStorage when it changes, but only after initial mount
  useEffect(() => {
    if (hasMounted) {
      localStorage.setItem('cart', JSON.stringify(items));
    }
  }, [items, hasMounted]);

  const addToCart = (item: CartItem) => {
    setItems((currentItems) => {
      const existing = currentItems.find((i) => i.id === item.id);
      if (existing) {
        return currentItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...currentItems, { ...item, quantity: 1 }];
    });
  };


  const removeFromCart = (id: string) => {
    setItems(currentItems => {
      return currentItems.filter(item => item.id !== id);
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const getItemQuantity = (id: string) => {
    return items.find(item => item.id === id)?.quantity || 0;
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items,
      showCart,
      setShowCart,
      addToCart,
      removeFromCart,
      clearCart,
      getItemQuantity,
      totalItems,
      updateQuantity
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
