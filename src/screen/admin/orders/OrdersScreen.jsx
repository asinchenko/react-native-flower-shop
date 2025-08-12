import { useNavigation } from "@react-navigation/native";
import { useAtom } from "jotai";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { userDetailsAtom } from "../../../context/authAtoms";

const OrdersScreen = () => {
  const [orders, setOrders] = useState([]); // Orders data
  const [userDetails] = useAtom(userDetailsAtom); // Access user details and token
  const navigation = useNavigation();

  useEffect(() => {
    fetchOrders();
  }, []);

  // Fetch orders from API
  const fetchOrders = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/sales/", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userDetails.accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();
      setOrders(data); // Update state with fetched orders
    } catch (error) {
      console.error("Error fetching orders:", error.message);
      Alert.alert("Ошибка", "Не удалось загрузить список заказов.");
    }
  };

  const handleOrderDetails = (item) => {
    navigation.navigate("OrdersDetailsScreen", { item });
  };

  const renderOrderItem = ({ item }) => {
    console.log("item: ", item);
    return (
      <View style={styles.orderRow}>
        {/* Product Image */}
        <Image
          source={{
            uri:
              item.product.image ||
              "https://www.shutterstock.com/image-vector/deleted-rubber-stamp-seal-vector-600nw-2245269333.jpg",
          }}
          style={styles.orderImage}
        />

        {/* Order Info */}
        <View style={styles.orderInfo}>
          <Text style={styles.orderTitle}>{item.product.name}</Text>
          <Text style={styles.orderDate}>Дата заказа: {item.sale_date}</Text>
          <Text
            style={
              item.status == 1
                ? styles.orderStatusDelivered
                : styles.orderStatusPending
            }
          >
            Статус: {item.status ? "Доставлен" : "Ожидается доставки"}
          </Text>
        </View>

        {/* Details Button */}
        <TouchableOpacity
          style={styles.detailsButton}
          onPress={() => handleOrderDetails(item)}
        >
          <Icon name="chevron-forward-outline" size={20} color="#888" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Заказы</Text>
      </View>

      {/* Orders List */}
      <FlatList
        data={orders}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.sale_id.toString()}
      />
    </LinearGradient>
  );
};

export default OrdersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F9F9F9",
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF6F61",
  },
  orderRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: "center",
  },
  orderImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 15,
  },
  orderInfo: {
    flex: 1,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  orderDate: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },
  orderStatusDelivered: {
    fontSize: 14,
    color: "#4CAF50",
    marginTop: 5,
  },
  orderStatusPending: {
    fontSize: 14,
    color: "#E96E6E",
    marginTop: 5,
  },
  detailsButton: {
    marginLeft: 10,
  },
});
