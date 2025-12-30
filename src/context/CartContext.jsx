/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addItem = (item, quantity) => {
    const qty = Number(quantity);
    if (!item?.id || qty < 1) return;

    setCart((prev) => {
      const existing = prev.find((p) => String(p.id) === String(item.id));

      if (existing) {
        return prev.map((p) =>
          String(p.id) === String(item.id)
            ? { ...p, quantity: p.quantity + qty }
            : p
        );
      }

      return [
        ...prev,
        {
          id: item.id,
          title: item.title,
          price: item.price,
          image: item.image,
          quantity: qty,
        },
      ];
    });
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((p) => String(p.id) !== String(id)));
  };

  const clearCart = () => setCart([]);

  const totalQuantity = useMemo(
    () => cart.reduce((acc, p) => acc + Number(p.quantity || 0), 0),
    [cart]
  );

  const totalPrice = useMemo(
    () =>
      cart.reduce(
        (acc, p) => acc + Number(p.price || 0) * Number(p.quantity || 0),
        0
      ),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      addItem,
      removeItem,
      clearCart,
      totalQuantity,
      totalPrice,
    }),
    [cart, totalQuantity, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
