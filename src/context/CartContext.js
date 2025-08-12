import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    loadCartItems();
  }, []);

  const loadCartItems = async () => {
    let cartItems = await AsyncStorage.getItem("cart");
    cartItems = cartItems ? JSON.parse(cartItems) : [];
    setCartItems(cartItems);
    calculateTotalPrice(cartItems);
  };

  const addToCartItem = async (item) => {
    try {
      let cartItems = await AsyncStorage.getItem("cart");
      cartItems = cartItems ? JSON.parse(cartItems) : [];

      // Check if item already exists in the cart
      const isExist = cartItems.findIndex(
        (cartItem) => cartItem.product_id === item.product_id
      );

      if (isExist === -1) {
        // Add the new item
        cartItems.push(item);
        await AsyncStorage.setItem("cart", JSON.stringify(cartItems));

        // Update state
        setCartItems(cartItems);
        calculateTotalPrice(cartItems);
        console.log(`Item ${item.product_id} added to cart`);
      } else {
        console.log(`Item ${item.product_id} is already in the cart`);
      }
    } catch (error) {
      console.error("Error adding item to cart:", error.message);
    }
  };

  const deleteCartItem = async (product_id) => {
    let cartItems = await AsyncStorage.getItem("cart");
    cartItems = cartItems ? JSON.parse(cartItems) : [];
    cartItems = cartItems.filter((item) => item.product_id !== product_id);
    setCartItems(cartItems);
    calculateTotalPrice(cartItems);
    await AsyncStorage.setItem("cart", JSON.stringify(cartItems));
  };

  const calculateTotalPrice = (cartItems) => {
    let totalSum = cartItems.reduce(
      (total, item) => total + Number(item.price),
      0
    );
    //totalSum = totalSum.toFixed(2);
    setTotalPrice(totalSum);
  };
  const value = {
    cartItems,
    addToCartItem,
    deleteCartItem,
    totalPrice,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
