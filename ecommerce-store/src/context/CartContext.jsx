import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

 
  useEffect(() => {

    localStorage.setItem("cart", JSON.stringify(cartItems));

  }, [cartItems]);


  function addToCart(product) {

    const existing = cartItems.find(
      (item) => item.id === product.id
    );

    if (existing) {

      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );

    } else {

      setCartItems([
        ...cartItems,
        { ...product, quantity: 1 }
      ]);

    }

  }


  // Increase quantity
  function increaseQuantity(id) {

    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

  }


  // Decrease quantity
  function decreaseQuantity(id) {

    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

  }


  // Remove product
  function removeFromCart(id) {

    setCartItems(
      cartItems.filter((item) => item.id !== id)
    );

  }


  // Calculate total quantity
  const itemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );


  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );


  return (

    <CartContext.Provider
      value={{
        cartItems,
        itemCount,
        totalPrice,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart
      }}
    >

      {children}

    </CartContext.Provider>

  );

}


export function useCart() {

  return useContext(CartContext);

}