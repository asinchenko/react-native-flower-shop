import { useAtom } from "jotai";
import React, { useContext } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import CartCard from "../components/CartCard";
import Header from "../components/Header";
import { userDetailsAtom } from "../context/authAtoms";
import { CartContext } from "../context/CartContext";
import { fonts } from "../utils/fonts";

const CartScreen = () => {
  const { cartItems, deleteCartItem, totalPrice } = useContext(CartContext);
  const [userDetails] = useAtom(userDetailsAtom);
  const handleDeleteItem = async (product_id) => {
    await deleteCartItem(product_id);
  };

  const handleCheckout = async () => {
    //const customerId = 1; // Replace with the logged-in customer's ID if available
    const saleDate = new Date().toISOString().split("T")[0]; // Current date in YYYY-MM-DD format

    try {
      for (const item of cartItems) {
        const saleData = {
          product_id: item.product_id,
          customer_id: userDetails.id, // Include customer ID
          sale_date: saleDate,
          quantity: item.quantity || 1,
          total_amount: item.price * (item.quantity || 1),
          status: 0,
        };
        console.log("api data", saleData);
        const response = await fetch("http://127.0.0.1:8000/api/sales/", {
          method: "POST", // Change to POST to create new sales
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userDetails.accessToken}`,
          },
          body: JSON.stringify(saleData),
        });

        if (!response.ok) {
          throw new Error("Failed to create sale");
        }
      }

      Alert.alert("Success", "Checkout completed successfully!");
    } catch (error) {
      console.error("Error during checkout:", error);
      Alert.alert("Error", "Failed to complete checkout. Please try again.");
    }
  };

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      <View style={styles.header}>
        <Header isCart={true} />
      </View>
      <FlatList
        data={cartItems}
        renderItem={({ item }) => (
          <CartCard item={item} handleDelete={handleDeleteItem} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ marginTop: 40, paddingBottom: 200 }}
        ListFooterComponent={
          <>
            <View style={styles.bottomContentContainer}>
              <View style={styles.flexRowContainer}>
                <Text style={styles.titleText}>Total:</Text>
                <Text style={styles.priceText}>{totalPrice} ₽</Text>
              </View>
              <View style={styles.flexRowContainer}>
                <Text style={styles.titleText}>Shipping:</Text>
                <Text style={styles.priceText}>0.0 ₽</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.flexRowContainer}>
                <Text style={styles.titleText}>Grand Total:</Text>
                <Text style={[styles.priceText, styles.grandPriceText]}>
                  {totalPrice} ₽
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.button} onPress={handleCheckout}>
              <Text style={styles.buttonText}>Checkout</Text>
            </TouchableOpacity>
          </>
        }
      />
    </LinearGradient>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  header: {},
  flexRowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  bottomContentContainer: {
    marginHorizontal: 10,
    marginTop: 30,
  },
  titleText: {
    fontSize: 18,
    color: "#757575",
    fontWeight: "500",
  },
  priceText: {
    fontSize: 18,
    color: "#757575",
    fontWeight: "600",
  },
  divider: {
    borderWidth: 1,
    borderColor: "#C0C0C0",
    marginTop: 10,
    marginBottom: 5,
  },
  grandPriceText: {
    color: "#3C3C3C",
    fontWeight: "700",
  },
  button: {
    backgroundColor: "#E96E6E",
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    marginTop: 30,
  },
  buttonText: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "700",
    fontFamily: fonts.regular,
  },
});
