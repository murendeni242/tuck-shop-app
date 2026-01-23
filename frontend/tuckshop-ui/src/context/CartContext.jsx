import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  /**
   * ✅ Add to cart with STOCK PROTECTION
   */
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === product.id);

      // ❌ Product completely out of stock
      if (product.stockQuantity === 0) {
        alert("❌ Product is out of stock");
        return prev;
      }

      // ✅ Product already in cart
      if (existing) {
        // ❌ Prevent adding more than available stock
        if (existing.quantity >= product.stockQuantity) {
          alert("❌ Not enough stock available");
          return prev;
        }

        // ✅ Increase quantity safely
        return prev.map((p) =>
          p.id === product.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }

      // ✅ Add new product to cart
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  /**
   * ✅ Remove item from cart
   */
  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((p) => p.id !== productId));
  };

  /**
   * ✅ Clear cart after checkout
   */
  const clearCart = () => {
    setCartItems([]);
  };

  /**
   * ✅ Total price calculation
   */
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  /**
   * ✅ Used to refresh order history
   */
  const triggerOrderRefresh = () => {
    setOrderPlaced((prev) => !prev);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        totalAmount,
        orderPlaced,
        triggerOrderRefresh,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
