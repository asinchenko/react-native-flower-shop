import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";

const OrderDetailsScreen = ({ route }) => {
  const { item } = route.params;

  return (
    <LinearGradient colors={["#FDF0F3", "#FFFBFC"]} style={styles.container}>
      {/* item Info Card */}
      <View style={styles.card}>
        <Image
          source={{
            uri:
              item.product.image ||
              "https://www.shutterstock.com/image-vector/deleted-rubber-stamp-seal-vector-600nw-2245269333.jpg",
          }}
          style={styles.productImage}
        />
        <Text style={styles.title}>{item.product.name}</Text>
        <Text style={styles.date}>Дата заказа: {item.sale_date}</Text>
        <Text
          style={
            item.status == 1 ? styles.statusDelivered : styles.statusPending
          }
        >
          Статус: {item.status ? "Доставлен" : "Не доставлен"}
        </Text>
        <Text style={styles.customer}>
          Заказчик: {item.customer.first_name} {item.customer.last_name}
        </Text>
        <Text style={styles.price}>Цена: {item.total_amount} ₽</Text>
        <Text style={styles.address}>
          Адрес доставки: {item.deliveryAddress}
        </Text>
      </View>
    </LinearGradient>
  );
};

export default OrderDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F9F9F9",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    alignItems: "center",
    marginBottom: 20,
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginBottom: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF6F61",
    marginBottom: 10,
  },
  date: {
    fontSize: 16,
    color: "#555",
    marginBottom: 10,
  },
  statusDelivered: {
    fontSize: 16,
    color: "#4CAF50",
    marginBottom: 10,
  },
  statusPending: {
    fontSize: 16,
    color: "#E96E6E",
    marginBottom: 10,
  },
  customer: {
    fontSize: 16,
    color: "#333",
    marginBottom: 10,
  },
  price: {
    fontSize: 16,
    color: "#555",
    marginBottom: 10,
  },
  address: {
    fontSize: 16,
    color: "#777",
    marginBottom: 10,
  },
});
