import { createContext, useContext, useMemo, useState } from 'react';

const StoreContext = createContext(null);

const readSavedCart = () => {
  try {
    return JSON.parse(localStorage.getItem('watered-down-cart')) ?? [];
  } catch {
    return [];
  }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(readSavedCart);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  const persistCart = (nextCart) => {
    setCart(nextCart);
    localStorage.setItem('watered-down-cart', JSON.stringify(nextCart));
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.product.id === product.id);
    const nextCart = existing
      ? cart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...cart, { product, quantity: 1 }];

    persistCart(nextCart);
    showToast(`Hydration device detected: Nice! ${product.name} was added to your cart.`);
  };

  const removeFromCart = (productId) => {
    const nextCart = cart.filter((item) => item.product.id !== productId);
    persistCart(nextCart);
    showToast('Item removed. Your cart has been updated.', 'info');
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    const nextCart = cart.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item,
    );
    persistCart(nextCart);
  };

  const clearCart = () => persistCart([]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((total, item) => total + item.product.price * item.quantity, 0),
    [cart],
  );

  const value = {
    cart,
    cartCount,
    cartSubtotal,
    searchQuery,
    toast,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    setSearchQuery,
    setToast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return value;
}
