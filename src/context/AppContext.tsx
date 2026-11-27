'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export interface CartItem {
  serviceId: string;
  name: string;
  categoryName: string;
  durationMinutes: number;
  priceInr: number;
  quantity: number;
}

export interface AuthUser {
  id: string;
  mobile: string;
  name: string | null;
  email: string | null;
  role: string;
}

interface AppContextValue {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (serviceId: string) => void;
  updateQuantity: (serviceId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalAmountInr: number;
  totalDurationMins: number;
  token: string | null;
  user: AuthUser | null;
  setAuth: (token: string, user: AuthUser) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('up_beauty_cart');
      const savedToken = localStorage.getItem('up_auth_token');
      const savedUser = localStorage.getItem('up_auth_user');
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedToken) setToken(savedToken);
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('up_beauty_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.serviceId === item.serviceId);
      if (existing) {
        return prev.map((i) =>
          i.serviceId === item.serviceId ? { ...i, quantity: Math.min(5, i.quantity + 1) } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (serviceId: string) => {
    setCart((prev) => prev.filter((i) => i.serviceId !== serviceId));
  };

  const updateQuantity = (serviceId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(serviceId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.serviceId === serviceId ? { ...i, quantity: Math.min(5, quantity) } : i))
    );
  };

  const clearCart = () => setCart([]);

  const setAuth = (newToken: string, newUser: AuthUser) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('up_auth_token', newToken);
    localStorage.setItem('up_auth_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('up_auth_token');
    localStorage.removeItem('up_auth_user');
  };

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalAmountInr = cart.reduce((sum, i) => sum + i.priceInr * i.quantity, 0);
  const totalDurationMins = cart.reduce((sum, i) => sum + i.durationMinutes * i.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalAmountInr,
        totalDurationMins,
        token,
        user,
        setAuth,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
